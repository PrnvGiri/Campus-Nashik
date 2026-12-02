import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchMyRegistrations } from '../api/client';
import { useUser } from '../context/UserContext';
import { getEventMetadata } from '../data/eventMetadata';
import type { MyRegistrationItem } from '../types/api';

export function MyRegistrationsPage() {
  const { currentUser } = useUser();
  const [searchParams] = useSearchParams();

  const confirmedEventId = searchParams.get('confirmed');
  const confirmedTitle = searchParams.get('title');

  const [registrations, setRegistrations] = useState<MyRegistrationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMyRegistrations(currentUser.id);
        if (!cancelled) {
          setRegistrations(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load your registrations.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [currentUser.id]);

  const confirmedMeta = confirmedEventId
    ? getEventMetadata(confirmedEventId, confirmedTitle ?? undefined)
    : null;

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Success Confirmation Card (shown right after registering) */}
      {confirmedEventId && confirmedTitle && confirmedMeta && (
        <section aria-label="Registration Confirmation">
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-md max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-success-container flex items-center justify-center text-success">
              <span
                className="material-symbols-outlined text-[40px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                check_circle
              </span>
            </div>

            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
              <span>Confirmed</span>
            </span>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
                You&apos;re Registered for {confirmedTitle}!
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                A confirmation pass has been sent to {currentUser.email}. Present your student ID at{' '}
                {confirmedMeta.location} on {confirmedMeta.date} at {confirmedMeta.time}.
              </p>
            </div>

            <a
              href="#my-registrations-list"
              className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-on-primary-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg">Go to My Registrations</span>
            </a>
          </div>
        </section>
      )}

      {/* My Registrations List */}
      <section
        id="my-registrations-list"
        aria-label="My Registrations"
        className="flex flex-col gap-gutter-md max-w-4xl w-full mx-auto"
      >
        <div className="flex items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            My Registrations
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {registrations.length} {registrations.length === 1 ? 'event' : 'events'}
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="p-gutter-lg rounded-md bg-danger-container border border-danger text-on-danger-container flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              error
            </span>
            <span className="font-body text-body-md">{error}</span>
          </div>
        )}

        {loading && (
          <div className="flex flex-col gap-gutter-md">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg shadow-sm animate-pulse flex items-center justify-between"
              >
                <div className="flex flex-col gap-2 w-1/2">
                  <div className="h-6 w-2/3 rounded bg-light-surface-container-high" />
                  <div className="h-4 w-full rounded bg-light-surface-container" />
                </div>
                <div className="h-7 w-24 rounded-full bg-light-surface-container-high" />
              </div>
            ))}
          </div>
        )}

        {!loading && !error && registrations.length === 0 && (
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span className="material-symbols-outlined text-[40px] text-light-outline" aria-hidden="true">
              confirmation_number
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                No registrations yet
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Explore upcoming campus events and reserve your seat.
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-on-primary-tint transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg">Explore Events</span>
            </Link>
          </div>
        )}

        {!loading && !error && registrations.length > 0 && (
          <div className="flex flex-col gap-gutter-md">
            {registrations.map((reg) => {
              const ev = reg.events;
              if (!ev) return null;
              const meta = getEventMetadata(ev.id, ev.title);

              return (
                <article
                  key={reg.id}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md hover:border-primary-tint-border transition-colors duration-state-change ease-state-change"
                >
                  <div className="flex flex-col gap-1">
                    <Link
                      to={`/events/${ev.id}`}
                      className="font-headline text-title-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change"
                    >
                      {ev.title}
                    </Link>
                    <div className="flex flex-wrap items-center gap-gutter-md text-light-on-surface-variant">
                      <span className="inline-flex items-center gap-1.5 font-body text-body-md tabular-nums">
                        <span className="material-symbols-outlined text-[16px] text-light-outline" aria-hidden="true">
                          calendar_today
                        </span>
                        {meta.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-body text-body-md">
                        <span className="material-symbols-outlined text-[16px] text-light-outline" aria-hidden="true">
                          location_on
                        </span>
                        {meta.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-gutter-md shrink-0">
                    <span
                      role="status"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                      <span>Registered</span>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
