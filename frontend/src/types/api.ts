export type EventStatus = 'open' | 'closed';

export interface EventItem {
  id: string;
  title: string;
  capacity: number;
  status: EventStatus;
  organizer_id: string;
}

export interface EventDetail extends EventItem {
  booked_seats: number;
  seats_left: number;
}

export interface RegistrationResponse {
  id: string;
  event_id: string;
  status: string;
}

export interface MyRegistrationItem {
  id: string;
  created_at: string;
  events: {
    id: string;
    title: string;
    capacity: number;
    status: EventStatus;
  };
}

export interface AttendeeItem {
  id: string;
  created_at: string;
  users: {
    id: string;
    email: string;
    role: string;
  };
}

export interface DemoUser {
  id: string;
  email: string;
  role: 'student' | 'organizer';
}
