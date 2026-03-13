// ─── Patient Details Action Types ─────────────────────────────────────────────
export const FETCH_PATIENT_DETAILS = "patientDetails/fetchPatientDetails";
export const SET_PATIENT_DETAILS = "patientDetails/setPatientDetails";
export const SET_PATIENT_DETAILS_ERROR = "patientDetails/setPatientDetailsError";
export const CLEAR_PATIENT_DETAILS = "patientDetails/clearPatientDetails";

// ─── Action Creators ─────────────────────────────────────────────────────────
export const fetchPatientDetails = (payload) => ({ type: FETCH_PATIENT_DETAILS, payload });
export const setPatientDetails = (payload) => ({ type: SET_PATIENT_DETAILS, payload });
export const setPatientDetailsError = (payload) => ({ type: SET_PATIENT_DETAILS_ERROR, payload });
export const clearPatientDetails = () => ({ type: CLEAR_PATIENT_DETAILS });
