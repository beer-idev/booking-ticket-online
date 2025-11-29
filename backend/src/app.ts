import express from "express";
import cors from "cors";
import bookingsRoutes from "./routes/bookings.routes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/", bookingsRoutes);

// Global error handler
app.use(errorHandler);

export default app;


