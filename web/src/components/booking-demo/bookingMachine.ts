/**
 * Seat booking rules as a pure reducer. `now` is always passed in, so the
 * countdown can be tested without waiting for it.
 */
export const SEAT_COUNT = 24;
export const HOLD_MS = 45_000;

export type Phase = 'browsing' | 'selected' | 'held' | 'confirmed';
export type Notice = 'rivalWaiting' | 'protected' | 'conflict' | 'expired';

export interface BookingState {
  phase: Phase;
  /** The visitor's seat, or null while browsing. */
  seat: number | null;
  /** Seats the visitor's map shows as taken. It can be behind the server. */
  taken: number[];
  /** Seat another customer has on the server that the visitor's map does not show yet. */
  rivalSeat: number | null;
  expiresAt: number | null;
  notice: Notice | null;
  /** Seat the notice is about, kept after `seat` is cleared. */
  noticeSeat: number | null;
}

export type BookingAction =
  | { type: 'select'; seat: number }
  | { type: 'rival' }
  | { type: 'hold'; now: number }
  | { type: 'tick'; now: number }
  | { type: 'release' }
  | { type: 'confirm'; now: number }
  | { type: 'reset' };

export const initialState: BookingState = {
  phase: 'browsing',
  seat: null,
  taken: [2, 3, 5, 10, 13, 14, 19, 24],
  rivalSeat: null,
  expiresAt: null,
  notice: null,
  noticeSeat: null,
};

/** Back to the map, showing every seat the server knows is taken. */
function browse(state: BookingState, notice: Notice | null = null): BookingState {
  return {
    ...initialState,
    taken: state.rivalSeat === null ? state.taken : [...state.taken, state.rivalSeat],
    notice,
    noticeSeat: notice ? state.seat : null,
  };
}

const isExpired = (state: BookingState, now: number) =>
  state.phase === 'held' && state.expiresAt !== null && now >= state.expiresAt;

export function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'select':
      if (state.phase === 'confirmed' || state.taken.includes(action.seat)) return state;
      if (action.seat === state.seat) return state;
      return { ...browse(state), phase: 'selected', seat: action.seat };

    case 'rival':
      // Before a hold the other customer wins. After it, the hold protects the seat.
      if (state.phase === 'selected') {
        return { ...state, rivalSeat: state.seat, notice: 'rivalWaiting' };
      }
      return state.phase === 'held' ? { ...state, notice: 'protected' } : state;

    case 'hold':
      if (state.phase !== 'selected') return state;
      if (state.rivalSeat === state.seat) return browse(state, 'conflict');
      return { ...state, phase: 'held', expiresAt: action.now + HOLD_MS, notice: null };

    case 'tick':
      return isExpired(state, action.now) ? browse(state, 'expired') : state;

    case 'release':
      return state.phase === 'held' ? browse(state) : state;

    case 'confirm':
      if (state.phase !== 'held') return state;
      if (isExpired(state, action.now)) return browse(state, 'expired');
      return { ...state, phase: 'confirmed', expiresAt: null, notice: null };

    case 'reset':
      return initialState;
  }
}
