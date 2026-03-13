// ─── Patients Action Types ────────────────────────────────────────────────────
export const FETCH_PATIENTS = "patients/fetchPatients";
export const SET_INITIAL_PATIENTS = "patients/setInitialPatients";
export const SET_CURRENT_PAGE = "patients/setCurrentPage";
export const SET_PAGE_LOADING = "patients/setPageLoading";
export const SET_PREFETCHING = "patients/setPrefetching";
export const APPEND_PATIENTS = "patients/appendPatients";
export const SET_PATIENTS_ERROR = "patients/setPatientsError";

// ─── Action Creators ─────────────────────────────────────────────────────────
export const fetchPatients = () => ({ type: FETCH_PATIENTS });
export const setInitialPatients = (payload) => ({ type: SET_INITIAL_PATIENTS, payload });
export const setCurrentPage = (payload) => ({ type: SET_CURRENT_PAGE, payload });
export const setPageLoading = (payload) => ({ type: SET_PAGE_LOADING, payload });
export const setPrefetching = (payload) => ({ type: SET_PREFETCHING, payload });
export const appendPatients = (payload) => ({ type: APPEND_PATIENTS, payload });
export const setPatientsError = (payload) => ({ type: SET_PATIENTS_ERROR, payload });
