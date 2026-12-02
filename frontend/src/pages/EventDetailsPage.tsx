import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ApiError,
  fetchEventAttendees,
  fetchEventDetails,
  fetchMyRegistrations,
  registerForEvent,
} from '../api/client';
import { useUser } from '../context/UserContext';
import { getEventMetadata } from '../data/eventMetadata';
import type { AttendeeItem, EventDetail } from '../types/api';

export function EventDetailsPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const { currentUser } = useUser();

  const [event, setEvent] = useState<EventDetail | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [attendees, setAttendees] = useState<AttendeeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (!eventId) return;
    setLoading(true);
    setError(null);
    setActionError(null);

    try {
      const [detail, myRegs] = await Promise.all([
        fetchEventDetails(eventId),
        fetchMyRegistrations(currentUser.id).catch(() => []),
      ]);
      setEvent(detail);
      setIsRegistered(myRegs.some((reg) => reg.events?.id === eventId));

      if (currentUser.id === detail.organizer_id) {
        const attendeeList = await fetchEventAttendees(eventId, currentUser.id).catch(() => []);
        setAttendees(attendeeList);
      } else {
        setAttendees([]);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load event details.'
      );
    } finally {
      setLoading(false);
    }
  }, [eventId, currentUser.id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleRegister() {
    if (!event) return;
    setSubmitting(true);
    setActionError(null);

    try {
      await registerForEvent(event.id, currentUser.id);
      navigate(
        `/registrations?confirmed=${encodeURIComponent(event.id)}&title=${encodeURIComponent(event.title)}`
      );
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.detail === 'DUPLICATE_REGISTRATION') {
          setIsRegistered(true);
          setActionError('You are already registered for this event.');
        } else if (err.detail === 'EVENT_FULL') {
          setActionError('Registration is full. No seats remaining.');
          await loadData();
        } else {
          setActionError(err.detail);
        }
      } else {
        setActionError('Failed to complete registration. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-lg">
        <div className="h-5 w-48 rounded bg-light-surface-container-high animate-pulse" />
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden shadow-sm animate-pulse">
          <div className="h-64 md:h-80 bg-light-surface-container-high" />
          <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="h-10 w-1/2 rounded bg-light-surface-container-high" />
            <div className="h-6 w-2/3 rounded bg-light-surface-container" />
            <div className="h-24 w-full rounded bg-light-surface-container" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !event) {
    return (
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-lg">
        <Link
          to="/"
          className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:underline w-fit"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          Back to Explore Events
        </Link>
        <div
          role="alert"
          className="p-gutter-lg rounded-md bg-danger-container border border-danger text-on-danger-container flex items-center gap-gutter-sm"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            error
          </span>
          <span className="font-body text-body-md">{error ?? 'Event not found.'}</span>
        </div>
      </main>
    );
  }

  const meta = getEventMetadata(event.id, event.title);
  const isFull = event.seats_left <= 0 || event.status !== 'open';
  const isOrganizer = currentUser.id === event.organizer_id;

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-lg">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-sm text-light-on-surface-variant">
        <Link
          to="/"
          className="font-label text-label-lg hover:text-light-primary transition-colors duration-state-change ease-state-change"
        >
          Explore Events
        </Link>
        <span className="material-symbols-outlined text-[18px] text-light-outline" aria-hidden="true">
          chevron_right
        </span>
        <span className="font-label text-label-lg text-light-on-surface" aria-current="page">
          {event.title}
        </span>
      </nav>

      {/* Event Detail Card */}
      <article className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden shadow-sm">
        {/* Event Banner */}
        <div className="h-64 md:h-80 w-full overflow-hidden border-b border-light-outline-variant bg-light-surface-container">
          <img src={meta.imageUrl} alt={meta.imageAlt} className="w-full h-full object-cover" />
        </div>

        <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          {/* Title & Key Facts Row */}
          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              {event.title}
            </h1>

            {/* Key Facts Badges */}
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container border border-light-outline-variant text-light-on-surface">
                <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                  calendar_today
                </span>
                <span className="font-label text-label-lg tabular-nums">{meta.date}</span>
              </span>

              <span className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container border border-light-outline-variant text-light-on-surface">
                <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                  schedule
                </span>
                <span className="font-label text-label-lg tabular-nums">{meta.time}</span>
              </span>

              <span className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container border border-light-outline-variant text-light-on-surface">
                <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                  location_on
                </span>
                <span className="font-label text-label-lg">{meta.location}</span>
              </span>

              <span
                role="status"
                className={`inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full border ${
                  isFull
                    ? 'bg-danger-container border-danger text-on-danger-container'
                    : 'bg-primary-tint border-primary-tint-border text-on-primary-tint'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  group
                </span>
                <span className="font-mono text-mono-sm tabular-nums">
                  {isFull ? '0 seats left' : `${event.seats_left} seats left`}
                </span>
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="max-w-prose">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {meta.description}
            </p>
          </div>

          <hr className="border-light-outline-variant" />

          {/* Registration Action */}
          <section aria-label="Event Registration" className="flex flex-col gap-gutter-md">
            {actionError && (
              <div
                role="alert"
                className="p-gutter-md rounded-md bg-danger-container border border-danger text-on-danger-container flex items-center gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  error
                </span>
                <span className="font-body text-body-md">{actionError}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-md text-light-on-surface">
                  {isRegistered
                    ? 'You are registered for this event'
                    : isFull
                    ? 'Registration closed'
                    : 'Reserve your spot'}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  {event.booked_seats} of {event.capacity} seats booked
                </p>
              </div>

              <div className="w-full sm:w-auto sm:min-w-[220px]">
                {isRegistered ? (
                  <Link
                    to="/registrations"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-success-container text-on-success-container border border-success hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      check
                    </span>
                    <span className="font-label text-label-lg">Registered</span>
                  </Link>
                ) : isFull ? (
                  <div className="flex flex-col items-stretch sm:items-end gap-gutter-sm">
                    <span
                      role="status"
                      className="inline-flex items-center justify-center gap-1 px-2.5 py-0.5 rounded-full bg-danger-container text-on-danger-container border border-danger font-label text-label-md"
                    >
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                        error
                      </span>
                      <span>Registration is full</span>
                    </span>
                    <button
                      type="button"
                      disabled
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-surface-container-high text-light-on-surface-variant border border-light-outline-variant cursor-not-allowed"
                    >
                      <span className="font-label text-label-lg">Event Full</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleRegister}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-on-primary-tint disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span className="font-label text-label-lg">
                      {submitting ? 'Registering...' : 'Register Now'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Organizer Attendee View */}
          {isOrganizer && (
            <>
              <hr className="border-light-outline-variant" />
              <section aria-label="Organizer Attendee Roster" className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-md">
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    Registered Attendees
                  </h2>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {attendees.length} {attendees.length === 1 ? 'attendee' : 'attendees'}
                  </span>
                </div>

                {attendees.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    No students have registered for this event yet.
                  </p>
                ) : (
                  <div className="border border-light-outline-variant rounded-md overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-light-surface-container border-b border-light-outline-variant">
                        <tr>
                          <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">
                            Student Email
                          </th>
                          <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">
                            Role
                          </th>
                          <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">
                            Registered At
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        {attendees.map((att) => (
                          <tr key={att.id} className="bg-light-surface-container-low">
                            <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-on-surface">
                              {att.users?.email ?? 'Unknown'}
                            </td>
                            <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface-variant capitalize">
                              {att.users?.role ?? 'student'}
                            </td>
                            <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                              {new Date(att.created_at).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </article>
    </main>
  );
}
