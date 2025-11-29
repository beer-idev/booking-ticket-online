import request from "supertest";
import app from "../app";
import { prisma } from "../models";

describe("Bookings API", () => {
  beforeAll(async () => {
    await prisma.$connect();
  });

  beforeEach(async () => {
    await prisma.booking.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("creates a booking successfully", async () => {
    const res = await request(app).post("/bookings").send({
      name: "Alice",
      email: "alice@example.com"
    });
    expect(res.status).toBe(201);
    expect(res.body.message).toBe("จองสำเร็จ");
  });

  it("rejects duplicate email", async () => {
    await request(app).post("/bookings").send({
      name: "Alice",
      email: "alice@example.com"
    });
    const res = await request(app).post("/bookings").send({
      name: "Alice2",
      email: "alice@example.com"
    });
    expect(res.status).toBe(400);
  });

  it("returns full when capacity reached", async () => {
    process.env.BOOKING_CAPACITY = "1";
    await request(app).post("/bookings").send({
      name: "Alice",
      email: "alice@example.com"
    });
    const res = await request(app).post("/bookings").send({
      name: "Bob",
      email: "bob@example.com"
    });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("เต็มแล้ว");
  });

  it("deletes booking and frees seat", async () => {
    await request(app).post("/bookings").send({
      name: "Alice",
      email: "alice@example.com"
    });
    const res = await request(app).delete("/bookings/alice@example.com");
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("ยกเลิกสำเร็จ");
  });
});


