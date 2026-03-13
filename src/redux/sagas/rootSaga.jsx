import { all } from "redux-saga/effects";
import patientsSaga from "./patientsSaga";
import patientDetailsSaga from "./patientDetailsSaga";
import appointmentSaga from "./appointmentSaga";

export default function* rootSaga() {
  yield all([patientsSaga(), patientDetailsSaga(), appointmentSaga()]);
}