"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelBookingCtrl = exports.getUserBookingsCtrl = exports.createBookingCtrl = void 0;
const appError_1 = require("../../utils/appError");
const service_1 = require("./service");
const auth_middleware_1 = require("../../middleware/auth.middleware");
exports.createBookingCtrl = [
    auth_middleware_1.authenticateToken,
    async (req, res, next) => {
        try {
            const attendeeId = req.user.id;
            const { event_id, tickets_booked } = req.body;
            if (!event_id || !tickets_booked) {
                throw new appError_1.AppError("event_id and tickets_booked are required", 400);
            }
            if (tickets_booked <= 0) {
                throw new appError_1.AppError("tickets_booked must be greater than 0", 400);
            }
            const bookingId = req.params.id;
            const booking = await (0, service_1.bookTickets)(parseInt(bookingId), attendeeId, tickets_booked);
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
        }
        catch (error) {
            next(error);
        }
    },
];
exports.getUserBookingsCtrl = [
    auth_middleware_1.authenticateToken,
    async (req, res, next) => {
        try {
            const userId = req.user.id;
            const bookings = await (0, service_1.getUserBookings)(userId);
            res.status(200).json({
                success: true,
                message: "Bookings retrieved successfully",
                data: bookings,
            });
        }
        catch (error) {
            next(error);
        }
    },
];
exports.cancelBookingCtrl = [
    auth_middleware_1.authenticateToken,
    async (req, res, next) => {
        try {
            const bookingId = parseInt(req.params.id);
            const userId = req.user.id;
            const booking = await (0, service_1.cancelBooking)(bookingId, userId);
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
        }
        catch (error) {
            next(error);
        }
    },
];
//# sourceMappingURL=controller.js.map