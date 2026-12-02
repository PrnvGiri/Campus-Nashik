import { createContext, useContext, useState, type ReactNode } from 'react';
import { DEMO_USERS } from '../data/eventMetadata';
import type { DemoUser } from '../types/api';

interface UserContextValue {
  currentUser: DemoUser;
  setCurrentUser: (user: DemoUser) => void;
}

const STORAGE_KEY = 'campusconnect_active_user_id';

const UserContext = createContext<UserContextValue | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUserState] = useState<DemoUser>(() => {
    const savedId = localStorage.getItem(STORAGE_KEY);
    return DEMO_USERS.find((u) => u.id === savedId) ?? DEMO_USERS[0];
  });

  const setCurrentUser = (user: DemoUser) => {
    localStorage.setItem(STORAGE_KEY, user.id);
    setCurrentUserState(user);
  };

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return ctx;
}
