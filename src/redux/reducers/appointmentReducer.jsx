import {
    SAVE_APPOINTMENT,
    QUEUE_APPOINTMENT,
    FLUSH_QUEUE_ITEM,
    DELETE_APPOINTMENT,
    SET_NETWORK_STATUS,
} from "../actions/appointmentActions";

// ─── LocalStorage helpers ─────────────────────────────────────────────────────
const loadFromStorage = () => {
    try {
        const raw = localStorage.getItem("appointmentList");
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
};

const saveToStorage = (list) => {
    try {
        localStorage.setItem("appointmentList", JSON.stringify(list));
    } catch { }
};

const initialState = {
    appointmentList: loadFromStorage(),
    isOnline: navigator.onLine,
    offlineQueue: [],
};

const appointmentReducer = (state = initialState, action) => {
    switch (action.type) {

        case SAVE_APPOINTMENT: {
            const newAppt = {
                ...action.payload,
                id: `APT-${Date.now()}`,
                bookedAt: new Date().toISOString(),
                status: "Confirmed",
            };
            const updatedList = [newAppt, ...state.appointmentList];
            saveToStorage(updatedList);
            return { ...state, appointmentList: updatedList };
        }

        case QUEUE_APPOINTMENT: {
            const queued = {
                ...action.payload,
                _queueId: `Q-${Date.now()}-${Math.random().toString(36).slice(2)}`,
                _queuedAt: new Date().toISOString(),
            };
            return { ...state, offlineQueue: [...state.offlineQueue, queued] };
        }

        case FLUSH_QUEUE_ITEM: {
            const item = state.offlineQueue.find((q) => q._queueId === action.payload);
            if (!item) return state;

            const { _queueId, _queuedAt, ...rest } = item;
            const confirmed = {
                ...rest,
                id: `APT-${Date.now()}`,
                bookedAt: _queuedAt,
                syncedAt: new Date().toISOString(),
                status: "Confirmed",
            };
            const newList = [confirmed, ...state.appointmentList];
            const newQueue = state.offlineQueue.filter((q) => q._queueId !== _queueId);
            saveToStorage(newList);
            return { ...state, appointmentList: newList, offlineQueue: newQueue };
        }

        case DELETE_APPOINTMENT: {
            const filtered = state.appointmentList.filter((a) => a.id !== action.payload);
            saveToStorage(filtered);
            return { ...state, appointmentList: filtered };
        }

        case SET_NETWORK_STATUS:
            return { ...state, isOnline: action.payload };

        default:
            return state;
    }
};

export default appointmentReducer;
