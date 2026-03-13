import {
    FETCH_PATIENTS,
    SET_INITIAL_PATIENTS,
    SET_CURRENT_PAGE,
    SET_PAGE_LOADING,
    SET_PREFETCHING,
    APPEND_PATIENTS,
    SET_PATIENTS_ERROR,
} from "../actions/patientsActions";

const initialState = {
    list: [],
    loading: false,
    pageLoading: false,
    prefetching: false,
    error: null,
    currentPage: 1,
    pageSize: 5,
    total: 0,
    fetchedCount: 0,
};

const patientsReducer = (state = initialState, action) => {
    switch (action.type) {

        // ── Initial load ──────────────────────────────────────────────────────────
        case FETCH_PATIENTS:
            return {
                ...state,
                loading: true,
                error: null,
                list: [],
                fetchedCount: 0,
                currentPage: 1,
            };

        case SET_INITIAL_PATIENTS: {
            const { users, total } = action.payload;
            return {
                ...state,
                list: users,
                total,
                fetchedCount: users.length,
                loading: false,
                error: null,
            };
        }

        // ── Page change ───────────────────────────────────────────────────────────
        case SET_CURRENT_PAGE:
            return { ...state, currentPage: action.payload };

        case SET_PAGE_LOADING:
            return { ...state, pageLoading: action.payload };

        // ── Background prefetch ───────────────────────────────────────────────────
        case SET_PREFETCHING:
            return { ...state, prefetching: action.payload };

        case APPEND_PATIENTS: {
            const { users, total } = action.payload;
            const existingIds = new Set(state.list.map((p) => p.id));
            const fresh = users.filter((u) => !existingIds.has(u.id));
            const newList = [...state.list, ...fresh];
            return {
                ...state,
                list: newList,
                total,
                fetchedCount: newList.length,
                prefetching: false,
            };
        }

        case SET_PATIENTS_ERROR:
            return {
                ...state,
                error: action.payload,
                loading: false,
                prefetching: false,
            };

        default:
            return state;
    }
};

export default patientsReducer;
