import { Request, Response, NextFunction } from "express";
import { AppError } from "../../utils/appError";
import { bookTickets, getUserBookings, cancelBooking } from "./service";
import { authenticateToken } from "../../middleware/auth.middleware";

export const createBookingCtrl = [
  authenticateToken,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const attendeeId = (req as any).user.id;
      const { event_id, tickets_booked } = req.body;

      if (!event_id || !tickets_booked) {
        throw new AppError("event_id and tickets_booked are required", 400);
      }

      if (tickets_booked <= 0) {
        throw new AppError("tickets_booked must be greater than 0", 400);
      }

      const bookingId = req.params.id as string;
      const booking = await bookTickets(parseInt(bookingId), attendeeId, tickets_booked);

      res.status(201).json({
        success: true,
        message: "Tickets booked successfully",
        data: {
          id: booking.id,
          event_id: booking.event_id,
          attendee_id: booking.attendee_id,
          tickets_booked: booking.tickets_booked,
          total_price: booking.total_price,
          status: booking.status,
          created_at: booking.created_at,
          updated_at: booking.updated_at,
        },
      });
    } catch (error: any) {
      next(error);
    }
  },
];

export const getUserBookingsCtrl = [
  authenticateToken,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user.id;
      const bookings = await getUserBookings(userId);

      res.status(200).json({
        success: true,
        message: "Bookings retrieved successfully",
        data: bookings,
      });
    } catch (error: any) {
      next(error);
    }
  },
];

export const cancelBookingCtrl = [
  authenticateToken,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const bookingId = parseInt(req.params.id as string);
      const userId = (req as any).user.id;

      const booking = await cancelBooking(bookingId, userId);

      res.status(200).json({
        success: true,
        message: "Booking cancelled successfully",
        data: {
          id: booking.id,
          event_id: booking.event_id,
          attendee_id: booking.attendee_id,
          tickets_booked: booking.tickets_booked,
          total_price: booking.total_price,
          status: booking.status,
          created_at: booking.created_at,
          updated_at: booking.updated_at,
        },
      });
    } catch (error: any) {
      next(error);
    }
  },
];