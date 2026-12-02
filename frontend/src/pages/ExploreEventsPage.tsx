import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchEventDetails, fetchEvents } from '../api/client';
import { getEventMetadata, type EventCategory } from '../data/eventMetadata';
import type { EventItem } from '../types/api';

interface EnrichedEvent extends EventItem {
  seatsLeft: number;
}

const CATEGORIES: EventCategory[] = ['All', 'AI', 'Robotics', 'Open Source'];

export function ExploreEventsPage() {
  const [events, setEvents] = useState<EnrichedEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<EventCategory>('All');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const list = await fetchEvents();
        const details = await Promise.all(
          list.map(async (ev) => {
            try {
              const detail = await fetchEventDetails(ev.id);
              return { ...ev, seatsLeft: detail.seats_left };
            } catch {
              return { ...ev, seatsLeft: ev.capacity };
            }
          })
        );
        if (!cancelled) {
          setEvents(details);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load campus events. Please ensure the backend server is running.'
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
  }, []);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return events.filter((ev) => {
      const meta = getEventMetadata(ev.id, ev.title);
      const matchesCategory = activeCategory === 'All' || meta.category === activeCategory;
      const matchesSearch =
        !query ||
        ev.title.toLowerCase().includes(query) ||
        meta.location.toLowerCase().includes(query) ||
        meta.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [events, searchQuery, activeCategory]);

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Page Header & Controls */}
      <section className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Find your next campus experience.
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Discover hands-on workshops, tech talks, and student-led build nights across campus.
          </p>
        </div>

        {/* Search & Filter Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          {/* Searchbar */}
          <form
            role="search"
            className="relative flex items-center w-full md:max-w-md"
            onSubmit={(e) => e.preventDefault()}
          >
            <span
              className="material-symbols-outlined text-[20px] text-light-outline absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="event-search"
              type="search"
              aria-label="Search events"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-primary-tint transition-colors duration-state-change ease-state-change"
            />
          </form>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Event categories">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={
                    isSelected
                      ? 'inline-flex items-center px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer'
                      : 'inline-flex items-center px-gutter-md py-2 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer'
                  }
                >
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Error State */}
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

      {/* Loading Skeleton */}
      {loading && (
        <section aria-label="Loading events" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden shadow-sm animate-pulse"
            >
              <div className="h-44 bg-light-surface-container-high" />
              <div className="p-gutter-lg flex flex-col gap-gutter-md">
                <div className="h-6 w-2/3 rounded bg-light-surface-container-high" />
                <div className="h-4 w-1/2 rounded bg-light-surface-container" />
                <div className="h-4 w-3/4 rounded bg-light-surface-container" />
                <div className="h-10 w-full rounded bg-light-surface-container-high mt-2" />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Event Cards Grid */}
      {!loading && !error && (
        <section aria-label="Upcoming Campus Events">
          {filteredEvents.length === 0 ? (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[36px] text-light-outline" aria-hidden="true">
                event_busy
              </span>
              <h2 className="font-headline text-title-lg text-light-on-surface">No matching events</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Try clearing your search or selecting a different category filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredEvents.map((ev) => {
                const meta = getEventMetadata(ev.id, ev.title);
                const isFull = ev.seatsLeft <= 0 || ev.status !== 'open';

                return (
                  <article
                    key={ev.id}
                    className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col justify-between h-full hover:border-primary-tint-border transition-colors duration-state-change ease-state-change"
                  >
                    <div>
                      <div className="h-44 overflow-hidden border-b border-light-outline-variant bg-light-surface-container">
                        <img
                          src={meta.imageUrl}
                          alt={meta.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-gutter-lg flex flex-col gap-gutter-md">
                        <div className="flex items-start justify-between gap-gutter-sm">
                          <h2 className="font-headline text-title-lg text-light-on-surface">
                            {ev.title}
                          </h2>
                          <span
                            role="status"
                            className={`inline-flex items-center px-2.5 py-1 rounded-full font-mono text-mono-sm shrink-0 tabular-nums ${
                              isFull
                                ? 'bg-danger-container text-on-danger-container'
                                : 'bg-primary-tint text-on-primary-tint'
                            }`}
                          >
                            {isFull ? 'Event Full' : `${ev.seatsLeft} seats left`}
                          </span>
                        </div>

                        <div className="flex flex-col gap-gutter-sm text-light-on-surface-variant">
                          <div className="flex items-center gap-gutter-sm">
                            <span
                              className="material-symbols-outlined text-[18px] text-light-outline"
                              aria-hidden="true"
                            >
                              calendar_today
                            </span>
                            <span className="font-body text-body-md tabular-nums">
                              {meta.date}
                            </span>
                          </div>
                          <div className="flex items-center gap-gutter-sm">
                            <span
                              className="material-symbols-outlined text-[18px] text-light-outline"
                              aria-hidden="true"
                            >
                              location_on
                            </span>
                            <span className="font-body text-body-md">{meta.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm">
                      <Link
                        to={`/events/${ev.id}`}
                        className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-on-primary-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
                      >
                        <span className="font-label text-label-lg">View Details</span>
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
