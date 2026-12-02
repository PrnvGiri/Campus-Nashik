import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { DEMO_USERS } from '../data/eventMetadata';

export function Navbar() {
  const { currentUser, setCurrentUser } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'relative py-5 font-label text-label-lg text-light-primary border-b-2 border-light-primary'
      : 'relative py-5 font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change';

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        {/* Left: Logo */}
        <Link
          to="/"
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              hub
            </span>
          </span>
          <span className="font-headline text-title-lg text-light-on-surface tracking-tight">
            CampusConnect
          </span>
        </Link>

        {/* Middle Links */}
        <nav aria-label="Primary Navigation" className="flex items-center gap-gutter-lg md:gap-gutter-xl">
          <NavLink to="/" end className={navLinkClass}>
            Explore Events
          </NavLink>
          <NavLink to="/registrations" className={navLinkClass}>
            My Registrations
          </NavLink>
        </nav>

        {/* Right: User Avatar & Student Email Pill (with demo switcher) */}
        <div className="relative flex items-center gap-gutter-sm shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="listbox"
            title="Switch demo user"
            className="inline-flex items-center gap-gutter-sm pl-1.5 pr-3 py-1 rounded-full bg-light-surface-container border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-tint text-light-primary">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {currentUser.role === 'organizer' ? 'admin_panel_settings' : 'person'}
              </span>
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface hidden sm:inline">
              {currentUser.email}
            </span>
            <span className="material-symbols-outlined text-[16px] text-light-outline" aria-hidden="true">
              expand_more
            </span>
          </button>

          {menuOpen && (
            <div
              role="listbox"
              aria-label="Select Demo User"
              className="absolute right-0 top-full mt-2 w-64 rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-md py-1.5 z-40"
            >
              <div className="px-3 py-1.5 border-b border-light-outline-variant">
                <p className="font-label text-label-sm text-light-outline uppercase tracking-wider">
                  Demo Account
                </p>
              </div>
              {DEMO_USERS.map((user) => {
                const isSelected = user.id === currentUser.id;
                return (
                  <button
                    key={user.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setCurrentUser(user);
                      setMenuOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 transition-colors duration-state-change ease-state-change ${
                      isSelected
                        ? 'bg-primary-tint text-on-primary-tint'
                        : 'text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-mono text-mono-sm">{user.email}</span>
                      <span className="font-label text-label-sm text-light-on-surface-variant capitalize">
                        {user.role}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                        check
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
