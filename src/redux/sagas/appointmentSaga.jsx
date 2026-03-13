import { take, put, select, call, fork, delay } from "redux-saga/effects";
import {
  BOOK_APPOINTMENT,
  SET_NETWORK_STATUS,
  saveAppointment,
  queueAppointment,
  flushQueueItem,
} from "../actions/appointmentActions";

// ─── Handle Booking an Appointment ───────────────────────────────────────────
function* handleBookAppointment(payload) {
  // Check the network status first
  const isOnline = yield select((s) => s.bookings.isOnline);

  if (isOnline) {
    // If online, save directly to the appointment list
    yield put(saveAppointment(payload));
  } else {
    // If offline, queue the appointment to sync later
    yield put(queueAppointment(payload));
  }
}

// ─── Flush Offline Queue ──────────────────────────────────────────────────────
// Sequentially process the queue
function* flushOfflineQueue() {
  const queue = yield select((s) => s.bookings.offlineQueue);
  for (const item of queue) {
    // Adding a slight delay to simulate network requests and prevent UI freezing
    yield delay(200);
    yield put(flushQueueItem(item._queueId));
  }
}

// ─── Network Restoration Watcher ──────────────────────────────────────────────
// A persistent background watcher that waits for the network to come back online
function* watchNetworkRestore() {
  while (true) {
    // Wait for the online status action
    const action = yield take(SET_NETWORK_STATUS);
    if (action.payload === true) {
      // If back online, check if there's any pending items in the offline queue
      const queue = yield select((s) => s.bookings.offlineQueue);
      if (queue.length > 0) {
        // Trigger the queue flushing
        yield call(flushOfflineQueue);
      }
    }
  }
}

export default function* appointmentSaga() {
  yield fork(watchNetworkRestore);
  while (true) {
    const action = yield take(BOOK_APPOINTMENT);
    yield call(handleBookAppointment, action.payload);
  }
}