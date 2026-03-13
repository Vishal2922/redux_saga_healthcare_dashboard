import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import patientsReducer from "./reducers/patientsReducer";
import patientDetailsReducer from "./reducers/patientDetailsReducer";
import appointmentReducer from "./reducers/appointmentReducer";
import rootSaga from "./sagas/rootSaga";
import { setNetworkStatus } from "./actions/appointmentActions";

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    patients: patientsReducer,
    patientDetails: patientDetailsReducer,
    bookings: appointmentReducer,       // ← changed from "appointment"
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false, serializableCheck: false }).concat(
      sagaMiddleware
    ),
});

sagaMiddleware.run(rootSaga);

// ─── Network monitoring for Offline Features ─────────────────────────────────────
// Listen for browser online and offline events, saving the status to Redux.
// When online, appointmentSaga will automatically pick this up and flush any offline queue.
window.addEventListener("online", () => store.dispatch(setNetworkStatus(true)));
window.addEventListener("offline", () => store.dispatch(setNetworkStatus(false)));

export default store;