import { call, put, takeLatest, race, delay, cancelled } from "redux-saga/effects";
import {
  FETCH_PATIENT_DETAILS,
  setPatientDetails,
  setPatientDetailsError,
} from "../actions/patientDetailsActions";
import { apiFetchPatientDetails } from "../../utils/mockApi";

// ─── FEATURE 3: API Request Cancellation ─────────────────────────────────────
// Uses Redux-Saga's race() for timeout and takeLatest to automatically cancel
// pending side effects if the user rapidly switches patients.
// Wraps the API call with an AbortController so that when takeLatest aborts a 
// running saga, the finally block evaluates yield cancelled() to true and 
// explicitly halts the real HTTP network request.
function* handleFetchPatientDetails(action) {
  // 1. Create the AbortController to pass to the HTTP fetch call
  const abortController = new AbortController();
  let isRequestActive = true;

  try {
    console.log(
      `%c[API REQUEST] Fetching patient #${action.payload}...`,
      "color: #3b82f6; font-weight: bold;"
    );

    // 2. Wrap network request in a race to implement timeout protection.
    // takeLatest will automatically cancel this execution if a new
    // FETCH_PATIENT_DETAILS action is dispatched.
    const { result, timeout } = yield race({
      result: call(apiFetchPatientDetails, action.payload, abortController.signal),
      timeout: delay(3000),
    });

    if (timeout) {
      abortController.abort(); // Stop HTTP request
      isRequestActive = false;
      console.log(
        `%c[API TIMEOUT] ⏳ Request for patient #${action.payload} timed out (3 seconds)`,
        "color: #f59e0b; font-weight: bold;"
      );
      yield put(setPatientDetailsError("Request timed out. Please try again."));
    } else {
      isRequestActive = false;
      console.log(
        `%c[API SUCCESS] ✅ Request for patient #${action.payload} completed successfully`,
        "color: #10b981; font-weight: bold;"
      );
      yield put(setPatientDetails(result));
    }
  } catch (err) {
    isRequestActive = false;
    // If it's an AbortError due to cancellation, we don't want to dispatch an error action
    if (err.name === 'AbortError') {
      return;
    }
    console.log(
      `%c[API ERROR] ❌ Request for patient #${action.payload} failed: ${err.message}`,
      "color: #dc2626; font-weight: bold;"
    );
    yield put(setPatientDetailsError(err.message || "Failed to load patient"));
  } finally {
    // 3. This finally block runs no matter how the saga exits.
    // If the saga was cancelled by takeLatest because the user clicked a new patient...
    if (yield cancelled()) {
      if (isRequestActive) {
        // ...we abort the fetch request actively processing in the browser.
        abortController.abort(); // Cancel the actual fetch request
        console.log(
          `%c[API CANCELLED] ⛔ Request for patient #${action.payload} was cancelled (new patient selected)`,
          "color: #ef4444; font-weight: bold;"
        );
      }
    }
  }
}

export default function* patientDetailsSaga() {
  // takeLatest is key to Feature 3: it cancels the "handle" generator for any
  // previous requests in favor of only the most recently dispatched request.
  yield takeLatest(FETCH_PATIENT_DETAILS, handleFetchPatientDetails);
}