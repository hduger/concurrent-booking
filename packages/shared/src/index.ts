export type SeatStatus = 'available' | 'held' | 'booked';

export interface Seat {
  id: string;
  row: string;
  number: number;
  status: SeatStatus;
}

export interface Showtime {
  id: string;
  movieTitle: string;
  startsAt: string; // ISO format
  auditorium: string;
}

export interface HealthResponse {
  status: 'ok' | 'degraded';
  redis: 'up' | 'down';
  uptimeSeconds: number;
}
