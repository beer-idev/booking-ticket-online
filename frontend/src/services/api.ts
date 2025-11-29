import axios from "axios";

const api = axios.create({
  baseURL: "/"
});

export interface Booking {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export interface BookingStatusResponse {
  bookings: Booking[];
  availableSeats: number;
  status: "available" | "full";
}

export async function fetchBookings(): Promise<BookingStatusResponse> {
  const res = await api.get<BookingStatusResponse>("/bookings");
  return res.data;
}

export async function createBookingApi(name: string, email: string) {
  const res = await api.post("/bookings", { name, email });
  return res.data;
}

export async function cancelBookingApi(email: string) {
  const res = await api.delete(`/bookings/${encodeURIComponent(email)}`);
  return res.data;
}


