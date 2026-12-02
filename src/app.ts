import "reflect-metadata";
import express, { Application, Request, Response } from "express";
import eventRoutes from "./modules/event/route";
import bookingRoutes from "./modules/booking/route";
import authRoutes from "./modules/auth/route";
import { errorMiddleware } from "./middleware/error.middleware";

const app: Application = express();

app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/events", eventRoutes);
app.use("/api/v1/bookings", bookingRoutes);

// Type assertion to bypass the strict type checking for error middleware
(app as any).use(errorMiddleware);

export default app;