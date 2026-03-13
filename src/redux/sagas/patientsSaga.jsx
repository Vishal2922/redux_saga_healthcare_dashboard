import { call, put, takeLatest, takeEvery, select, fork } from "redux-saga/effects";
import {
  FETCH_PATIENTS,
  SET_CURRENT_PAGE,
  setInitialPatients,
  setPageLoading,
  setPrefetching,
  appendPatients,
  setPatientsError,
} from "../actions/patientsActions";
import { apiFetchPatients } from "../../utils/mockApi";

// ─── FEATURE 1: Pagination Performance Optimization (Prefetching) ───────────────
// Fetch records from fetchedCount up to neededUpTo
// Handles both "fill the gap" (jump forward) and "prefetch next batch" scenarios
// in a single API call. Skips entirely if store already has enough.
function* fetchUpTo(neededUpTo) {
  const { fetchedCount, total, prefetching } = yield select((s) => s.patients);

  // Clamp to server-side total
  const target = Math.min(neededUpTo, total);

  // Already have enough data OR already fetching
  if (fetchedCount >= target || prefetching) return;

  const limit = target - fetchedCount;

  try {
    yield put(setPrefetching(true));
    const data = yield call(apiFetchPatients, {
      limit,
      skip: fetchedCount,
    });
    yield put(appendPatients(data));
  } catch (err) {
    // Instead of failing silently, report the error so Redux state reflects the failure.
    // Also dispatch setPrefetching(false) so the loading spinner stops.
    yield put(setPatientsError(err.message || "Background prefetching failed"));
    yield put(setPrefetching(false));
  }
}

// ─── FEATURE 1: Initial Load with Pre-fetching ──────────────────────────────────
// Step 1: fetch 10 records → save to store → show page 1 (records 1–5)
// Step 2: immediately prefetch next 5 (records 11–15) in background
//         so store has [1–15] before user even thinks of clicking page 2

function* handleFetchPatients() {
  try {
    const data = yield call(apiFetchPatients, { limit: 10, skip: 0 });
    yield put(setInitialPatients(data));

    // Background prefetch records 11–15
    yield fork(fetchUpTo, 10);
  } catch (err) {
    yield put(setPatientsError(err.message || "Failed to fetch patients"));
  }
}

// ─── FEATURE 1: Page Navigation and Background Pre-fetching ───────────────────
// Smart prefetch: computes exactly how many records are needed for the target
// page + one batch ahead. Three scenarios:
//
//   1. CACHED PAGE (going back or sequential with prefetch already done)
//      → Data already in store, no fetch, instant render
//      → Still prefetch one batch ahead in background (fork)
//
//   2. UNCACHED PAGE (big forward jump, e.g. page 1 → page 5)
//      → Show page-level loading spinner
//      → Blocking fetch of all records up to (targetPage * pageSize + pageSize)
//      → Then render page with fresh data
//
// Timeline example (pageSize=5):
//   Boot: store = [1–15]
//
//   Page 2 → needs up to 15 → CACHED → show list[5–9] INSTANT
//            → fork prefetch up to 20 → store becomes [1–20]
//
//   Page 5 → needs up to 30 → NOT CACHED (store has 20)
//            → blocking fetch records 21–30 → store becomes [1–30]
//            → show list[20–24]
//
//   Page 3 → needs up to 20 → CACHED → show list[10–14] INSTANT (no fetch)

function* handleSetCurrentPage() {
  const { currentPage, pageSize, fetchedCount, total } = yield select(
    (s) => s.patients
  );

  // Records needed: all items for this page + one full batch ahead
  const neededForPage = currentPage * pageSize;       // end of current page
  const neededWithPrefetch = neededForPage + pageSize; // + one batch ahead

  if (fetchedCount < neededForPage) {
    // ── UNCACHED PAGE: must fetch before we can render ─────────────────────
    try {
      yield put(setPageLoading(true));
      const limit = Math.min(neededWithPrefetch, total) - fetchedCount;
      if (limit > 0) {
        yield put(setPrefetching(true));
        const data = yield call(apiFetchPatients, {
          limit,
          skip: fetchedCount,
        });
        yield put(appendPatients(data));
      }
    } catch (err) {
      yield put(setPatientsError(err.message || "Pagination fetch failed"));
      yield put(setPrefetching(false));
    } finally {
      yield put(setPageLoading(false));
    }
  } else {
    // ── CACHED PAGE: data is here, just silently prefetch one batch ahead ──
    yield fork(fetchUpTo, neededWithPrefetch);
  }
}

export default function* patientsSaga() {
  yield takeLatest(FETCH_PATIENTS, handleFetchPatients);
  yield takeEvery(SET_CURRENT_PAGE, handleSetCurrentPage);
}