// ─── Appointment Action Types ─────────────────────────────────────────────────
export const SAVE_APPOINTMENT = "appointment/saveAppointment";
export const QUEUE_APPOINTMENT = "appointment/queueAppointment";
export const FLUSH_QUEUE_ITEM = "appointment/flushQueueItem";
export const DELETE_APPOINTMENT = "appointment/deleteAppointment";
export const SET_NETWORK_STATUS = "appointment/setNetworkStatus";

// Saga-level action (dispatched by UI, handled only by saga)
export const BOOK_APPOINTMENT = "BOOK_APPOINTMENT";

// ─── Action Creators ─────────────────────────────────────────────────────────
export const saveAppointment = (payload) => ({ type: SAVE_APPOINTMENT, payload });
export const queueAppointment = (payload) => ({ type: QUEUE_APPOINTMENT, payload });
export const flushQueueItem = (payload) => ({ type: FLUSH_QUEUE_ITEM, payload });
export const deleteAppointment = (payload) => ({ type: DELETE_APPOINTMENT, payload });
export const setNetworkStatus = (payload) => ({ type: SET_NETWORK_STATUS, payload });
export const bookAppointment = (payload) => ({ type: BOOK_APPOINTMENT, payload });
