import { prisma } from "../models";

const DEFAULT_CAPACITY = 10;
const FULL_NOTIFICATION = "⚠️ ขณะนี้เต็มแล้ว";
const AVAILABLE_NOTIFICATION = "ℹ️ มีที่นั่งว่างแล้ว";

function getCapacity(): number {
  const fromEnv = process.env.BOOKING_CAPACITY;
  if (!fromEnv) return DEFAULT_CAPACITY;
  const num = Number(fromEnv);
  return Number.isFinite(num) && num > 0 ? num : DEFAULT_CAPACITY;
}

export async function getBookingStatus() {
  const count = await prisma.booking.count();
  const capacity = getCapacity();
  const availableSeats = Math.max(capacity - count, 0);
  const status = availableSeats > 0 ? "available" : "full";
  return { count, capacity, availableSeats, status };
}

export async function listBookings() {
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "asc" }
  });
  const { availableSeats, status } = await getBookingStatus();
  return { bookings, availableSeats, status };
}

export async function createBooking(name: string, email: string) {
  const { availableSeats } = await getBookingStatus();
  if (availableSeats <= 0) {
    const error = new Error("เต็มแล้ว");
    (error as any).code = "FULL";
    throw error;
  }

  // Check duplicate name/email explicitly (in addition to DB unique)
  const existing = await prisma.booking.findFirst({
    where: {
      OR: [{ name }, { email }]
    }
  });

  if (existing) {
    const error = new Error("ชื่อหรืออีเมลซ้ำ");
    (error as any).code = "DUPLICATE";
    throw error;
  }

  const booking = await prisma.booking.create({
    data: { name, email }
  });

  const status = await getBookingStatus();
  const notification = status.status === "full" ? FULL_NOTIFICATION : undefined;

  return {
    message: "จองสำเร็จ",
    booking,
    notification,
    ...status
  };
}

export async function cancelBooking(email: string) {
  const before = await getBookingStatus();
  const existing = await prisma.booking.findUnique({
    where: { email }
  });

  if (!existing) {
    const error = new Error("ไม่พบการจอง");
    (error as any).code = "NOT_FOUND";
    throw error;
  }

  await prisma.booking.delete({
    where: { email }
  });

  const after = await getBookingStatus();
  const notification =
    before.status === "full" && after.status === "available"
      ? AVAILABLE_NOTIFICATION
      : undefined;

  return {
    message: "ยกเลิกสำเร็จ",
    notification,
    ...after
  };
}
