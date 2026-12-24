import { useEffect, useReducer, useRef, useState } from 'react';

import { useLanguage } from '../../context/LanguageContext';
import { Button } from '../ui/Button';
import {
  bookingReducer,
  HOLD_MS,
  initialState,
  SEAT_COUNT,
  type BookingAction,
  type BookingState,
} from './bookingMachine';

const seats = Array.from({ length: SEAT_COUNT }, (_, i) => i + 1);

type SeatStatus = 'free' | 'taken' | 'selected' | 'held' | 'confirmed';

function seatStatus(state: BookingState, seat: number): SeatStatus {
  if (state.taken.includes(seat)) return 'taken';
  if (seat !== state.seat || state.phase === 'browsing') return 'free';
  return state.phase;
}

const seatShape = 'rounded-b-sm rounded-t-xl border-2';
const seatColors = {
  free: 'border-ink-soft/70 text-white hover:bg-white/15',
  yours: 'border-seat bg-seat text-ink',
  taken: 'border-transparent bg-white/10 text-ink-soft/60',
};

export function BookingDemo() {
  const { copy } = useLanguage();
  const t = copy.booking;
  const [state, dispatch] = useReducer(bookingReducer, initialState);
  const statusRef = useRef<HTMLHeadingElement>(null);
  const { phase, notice } = state;
  const n = String(state.seat ?? state.noticeSeat ?? '');
  const withSeat = (text: string) => text.replace('{n}', n);

  // The pressed button often disappears, so keep keyboard focus next to the result.
  const act = (action: BookingAction) => {
    dispatch(action);
    statusRef.current?.focus({ preventScroll: true });
  };

  const title = withSeat(t.titles[notice === 'conflict' || notice === 'expired' ? notice : phase]);

  return (
    <div
      role="group"
      aria-label={t.label}
      className="overflow-hidden rounded-2xl bg-ink text-white ring-1 ring-ink-soft/25"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 px-5 pt-5 sm:px-7 sm:pt-6">
        <h2 className="text-lg font-semibold">{t.route}</h2>
        <p className="text-sm text-ink-soft">
          <time dir="ltr">08:30</time>
        </p>
      </div>

      <div className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-7">
        <div className="mx-auto">
          {/* A bus does not mirror, so the plan stays left to right in Arabic. */}
          <div dir="ltr" className="rounded-t-[2rem] rounded-b-lg border-2 border-ink-soft/40 p-3 pt-4">
            <p className="mb-3 border-b-2 border-ink-soft/40 pb-2 text-center text-xs text-ink-soft">
              {t.front}
            </p>
            <div className="grid grid-cols-[repeat(2,2.75rem)_1rem_repeat(2,2.75rem)] gap-1.5">
              {seats.map((seat) => {
                const status = seatStatus(state, seat);
                const color = status === 'free' || status === 'taken' ? status : 'yours';
                return (
                  <button
                    key={seat}
                    type="button"
                    onClick={() => dispatch({ type: 'select', seat })}
                    disabled={status === 'taken' || phase === 'confirmed'}
                    aria-pressed={color === 'yours'}
                    aria-label={`${t.seat.replace('{n}', String(seat))}, ${t.seatStates[status]}`}
                    className={`h-11 text-sm font-semibold transition-colors focus-visible:outline-white ${seatShape} ${seatColors[color]} ${status === 'taken' ? 'line-through' : ''} ${seat % 4 === 3 ? 'col-start-4' : ''}`}
                  >
                    {seat}
                  </button>
                );
              })}
            </div>
          </div>
          <ul className="mt-3 flex justify-center gap-4 text-xs text-ink-soft">
            {(['free', 'yours', 'taken'] as const).map((key) => (
              <li key={key} className="flex items-center gap-1.5">
                <span className={`size-4 ${seatShape} ${seatColors[key]}`} aria-hidden />
                {t.legend[key]}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:min-h-80">
          <h3 ref={statusRef} tabIndex={-1} className="text-xl font-bold ltr:leading-snug">
            {title}
          </h3>

          {phase === 'held' && state.expiresAt !== null ? (
            <HoldTimer
              key={state.expiresAt}
              expiresAt={state.expiresAt}
              label={t.timeLeft}
              onTick={(now) => dispatch({ type: 'tick', now })}
            />
          ) : null}

          {phase === 'confirmed' ? (
            <div className="ticket-issue mt-4 rounded-md bg-seat text-ink">
              <div className="px-4 py-3">
                <p className="text-xs font-medium">{t.ticket}</p>
                <p className="font-semibold">{t.route}</p>
              </div>
              <div className="flex items-end justify-between border-t-2 border-dashed border-ink/50 px-4 py-3">
                <time dir="ltr" className="font-semibold">
                  08:30
                </time>
                <span className="text-4xl font-extrabold leading-none">{state.seat}</span>
              </div>
            </div>
          ) : null}

          <div className="mt-4 flex flex-col gap-2.5 empty:hidden">
            {phase === 'selected' ? (
              <>
                <Button onClick={() => act({ type: 'hold', now: Date.now() })}>{t.actions.hold}</Button>
                {notice !== 'rivalWaiting' ? (
                  <Button variant="secondary" className="hover:bg-white/10" onClick={() => act({ type: 'rival' })}>
                    {t.actions.rival}
                  </Button>
                ) : null}
              </>
            ) : null}
            {phase === 'held' ? (
              <>
                <Button onClick={() => act({ type: 'confirm', now: Date.now() })}>{t.actions.confirm}</Button>
                {notice !== 'protected' ? (
                  <Button variant="secondary" className="hover:bg-white/10" onClick={() => act({ type: 'rival' })}>
                    {t.actions.rivalHeld}
                  </Button>
                ) : null}
                <button
                  type="button"
                  onClick={() => act({ type: 'release' })}
                  className="min-h-11 text-sm font-medium underline underline-offset-4 focus-visible:outline-white"
                >
                  {t.actions.release}
                </button>
              </>
            ) : null}
            {phase === 'confirmed' ? (
              <Button variant="secondary" className="hover:bg-white/10" onClick={() => act({ type: 'reset' })}>
                {t.actions.again}
              </Button>
            ) : null}
          </div>

          <div className="mt-5 border-t sm:mt-auto border-ink-soft/30 pt-4 text-sm">
            <p className="font-semibold">{t.server}</p>
            <p className="mt-1 text-ink-soft">{t.explain[notice ?? phase]}</p>
          </div>
          <p role="status" className="sr-only">
            {title}. {t.explain[notice ?? phase]}
          </p>
        </div>
      </div>
      <p className="border-t border-ink-soft/30 px-5 py-3 text-xs text-ink-soft sm:px-7">{t.note}</p>
    </div>
  );
}

function HoldTimer({
  expiresAt,
  label,
  onTick,
}: {
  expiresAt: number;
  label: string;
  onTick: (now: number) => void;
}) {
  const [left, setLeft] = useState(HOLD_MS);
  const tick = useRef(onTick);
  tick.current = onTick;

  useEffect(() => {
    const id = window.setInterval(() => {
      const now = Date.now();
      setLeft(Math.max(0, expiresAt - now));
      tick.current(now);
    }, 250);
    return () => window.clearInterval(id);
  }, [expiresAt]);

  const seconds = Math.ceil(left / 1000);
  return (
    <div className="mt-3">
      <p className="flex items-baseline justify-between text-sm text-ink-soft">
        {label}
        <span dir="ltr" className="text-2xl font-bold tabular-nums text-white">
          0:{String(seconds).padStart(2, '0')}
        </span>
      </p>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/15" aria-hidden>
        <div className="h-full bg-seat" style={{ width: `${(left / HOLD_MS) * 100}%` }} />
      </div>
    </div>
  );
}
