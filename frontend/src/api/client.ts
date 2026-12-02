import type {
  AttendeeItem,
  EventDetail,
  EventItem,
  MyRegistrationItem,
  RegistrationResponse,
} from '../types/api';

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL ?? 'https://campus-nashik.vercel.app'
).replace(/\/+$/, '');

export class ApiError extends Error {
  status: number;
  detail: string;

  constructor(status: number, detail: string) {
    super(detail);
    this.status = status;
    this.detail = detail;
  }
}

async function request<T>(
  path: string,
  options: RequestInit & { userId?: string } = {}
): Promise<T> {
  const { userId, headers, ...rest } = options;
  const mergedHeaders = new Headers(headers);
  mergedHeaders.set('Content-Type', 'application/json');
  if (userId) {
    mergedHeaders.set('X-User-Id', userId);
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: mergedHeaders,
  });

  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (typeof data?.detail === 'string') {
        detail = data.detail;
      }
    } catch {
      // Ignore JSON parse error on non-JSON error responses
    }
    throw new ApiError(res.status, detail);
  }

  return res.json() as Promise<T>;
}

export function fetchEvents(search?: string): Promise<EventItem[]> {
  const params = new URLSearchParams();
  if (search && search.trim()) {
    params.set('search', search.trim());
  }
  const qs = params.toString();
  return request<EventItem[]>(`/api/events${qs ? `?${qs}` : ''}`);
}

export function fetchEventDetails(eventId: string): Promise<EventDetail> {
  return request<EventDetail>(`/api/events/${encodeURIComponent(eventId)}`);
}

export function registerForEvent(
  eventId: string,
  userId: string
): Promise<RegistrationResponse> {
  return request<RegistrationResponse>('/api/registrations', {
    method: 'POST',
    userId,
    body: JSON.stringify({ event_id: eventId }),
  });
}

export function fetchMyRegistrations(
  userId: string
): Promise<MyRegistrationItem[]> {
  return request<MyRegistrationItem[]>('/api/me/registrations', {
    userId,
  });
}

export function fetchEventAttendees(
  eventId: string,
  userId: string
): Promise<AttendeeItem[]> {
  return request<AttendeeItem[]>(
    `/api/events/${encodeURIComponent(eventId)}/registrations`,
    { userId }
  );
}
