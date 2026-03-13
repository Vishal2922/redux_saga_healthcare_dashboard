import {
    FETCH_PATIENT_DETAILS,
    SET_PATIENT_DETAILS,
    SET_PATIENT_DETAILS_ERROR,
    CLEAR_PATIENT_DETAILS,
} from "../actions/patientDetailsActions";

const initialState = {
    data: null,
    loading: false,
    error: null,
};

const patientDetailsReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_PATIENT_DETAILS:
            return { ...state, loading: true, error: null };

        case SET_PATIENT_DETAILS:
            return { ...state, data: action.payload, loading: false };

        case SET_PATIENT_DETAILS_ERROR:
            return { ...state, error: action.payload, loading: false };

        case CLEAR_PATIENT_DETAILS:
            return { ...state, data: null, error: null, loading: false };

        default:
            return state;
    }
};

export default patientDetailsReducer;
