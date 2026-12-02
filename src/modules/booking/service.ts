import pool from "../../config/db";
import { AppError } from "../../utils/appError";

export const bookTickets = async (
  eventId: number,
  attendeeId: number,
  ticketsBooked: number
) => {
  // 1. Find the event by event_id
  const event = await pool.query("SELECT * FROM events WHERE id = $1", [eventId]);
  if (event.rows.length === 0) {
    throw new AppError("Event not found", 404);
  }

  const eventDate = new Date(event.rows[0].date);
  const now = new Date();

  // 2. If the event's organizer_id equals req.user.id, return 403
  if (event.rows[0].organizer_id === attendeeId) {
    throw new AppError("Organizers cannot book their own events", 403);
  }

  // 3. If the event date has already passed, return 400
  if (eventDate < now) {
    throw new AppError("Cannot book tickets for an event that has already passed", 400);
  }

  // 4. Check if available_seats >= tickets_booked
  if (event.rows[0].available_seats < ticketsBooked) {
    throw new AppError("Insufficient available seats for this event", 400);
  }

  // 5. Calculate total_price
  const totalPrice = parseFloat(event.rows[0].price) * ticketsBooked;

  // 6. Decrement available_seats and insert the booking record
  const result = await pool.query(
    `INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
     VALUES ($1, $2, $3, $4, 'confirmed')
     RETURNING *`,
    [eventId, attendeeId, ticketsBooked, totalPrice.toString()]
  );

  // Decrement available_seats on the event
  await pool.query(
    "UPDATE events SET available_seats = available_seats - $1 WHERE id = $2",
    [ticketsBooked, eventId]
  );

  return result.rows[0];
};

export const getUserBookings = async (userId: number) => {
  const result = await pool.query(
    `SELECT b.id, b.event_id, b.tickets_booked, b.total_price, b.status, b.created_at, b.updated_at,
            e.title, e.date, e.location
     FROM bookings b
     JOIN events e ON b.event_id = e.id
     WHERE b.attendee_id = $1
     ORDER BY b.created_at DESC`,
    [userId]
  );

  return result.rows;
};

export const cancelBooking = async (
  bookingId: number,
  userId: number
) => {
  // 1. Find the booking. If it does not exist, return 404. If it exists but attendee_id is not req.user.id, return 403.
  const booking = await pool.query("SELECT * FROM bookings WHERE id = $1", [bookingId]);
  if (booking.rows.length === 0) {
    throw new AppError("Booking not found", 404);
  }

  if (booking.rows[0].attendee_id !== userId) {
    throw new AppError("Booking belongs to another user", 403);
  }

  // 2. If the booking status is already cancelled, return 409 Conflict.
  if (booking.rows[0].status === "cancelled") {
    throw new AppError("Booking is already cancelled", 409);
  }

  // 3. If the event date has already passed, return 400 Bad Request
  const event = await pool.query("SELECT * FROM events WHERE id = $1", [booking.rows[0].event_id]);
  const eventDate = new Date(event.rows[0].date);
  const now = new Date();

  if (eventDate < now) {
    throw new AppError("Cannot cancel booking for an event that has already started", 400);
  }

  // 4. Update the booking status to cancelled and add tickets_booked back to the event's available_seats
  const result = await pool.query(
    "UPDATE bookings SET status = 'cancelled', updated_at = NOW() WHERE id = $1 RETURNING *",
    [bookingId]
  );

  // Add tickets_back to available_seats
  await pool.query(
    "UPDATE events SET available_seats = available_seats + $1 WHERE id = $2",
    [booking.rows[0].tickets_booked, booking.rows[0].event_id]
  );

  return result.rows[0];
};