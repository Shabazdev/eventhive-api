import pool from "../../config/db";
import { AppError } from "../../utils/appError";

export const createEvent = async (
  organizerId: number,
  title: string,
  description: string,
  category: string,
  date: string,
  location: string,
  totalSeats: number,
  price: number
) => {
  // Check if organizer exists
  const organizerCheck = await pool.query("SELECT * FROM users WHERE id = $1", [organizerId]);
  if (organizerCheck.rows.length === 0) {
    throw new AppError("Organizer not found", 404);
  }

  // Check if event title already exists for this organizer
  const existingEvent = await pool.query(
    "SELECT * FROM events WHERE title = $1 AND organizer_id = $2",
    [title, organizerId]
  );
  if (existingEvent.rows.length > 0) {
    throw new AppError("Event title already exists for this organizer", 409);
  }

  const result = await pool.query(
    `INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
    [title, description, category, date, location, totalSeats, totalSeats, price, organizerId]
  );

  return result.rows[0];
};

export const getAllEvents = async (searchTerm?: string) => {
  let query = "SELECT e.*, u.name as organizer_name, u.email as organizer_email FROM events e JOIN users u ON e.organizer_id = u.id";
  const params: any[] = [];

  if (searchTerm) {
    query += " WHERE LOWER(e.title) LIKE LOWER($1) OR LOWER(e.description) LIKE LOWER($1)";
    params.push(`%${searchTerm}%`);
  }

  query += " ORDER BY e.created_at DESC";
  
  const result = await pool.query(query, params);
  return result.rows;
};

export const getEventById = async (eventId: number) => {
  const result = await pool.query(
    `SELECT e.*, u.id as organizer_id, u.name as organizer_name, u.email as organizer_email 
     FROM events e 
     JOIN users u ON e.organizer_id = u.id 
     WHERE e.id = $1`,
    [eventId]
  );

  if (result.rows.length === 0) {
    throw new AppError("Event not found", 404);
  }

  return result.rows[0];
};

export const updateEvent = async (
  eventId: number,
  updaterId: number,
  updates: { title?: string; description?: string; category?: string; date?: string; location?: string; total_seats?: number; price?: number }
) => {
  // First check if event exists
  const event = await pool.query("SELECT * FROM events WHERE id = $1", [eventId]);
  if (event.rows.length === 0) {
    throw new AppError("Event not found", 404);
  }

  // Check organizer permission
  if (event.rows[0].organizer_id !== updaterId) {
    throw new AppError("Not the owner of this event", 403);
  }

  // Count confirmed bookings for seat validation
  const bookingCount = await pool.query(
    "SELECT COALESCE(SUM(tickets_booked), 0) as sold FROM bookings WHERE event_id = $1 AND status = 'confirmed'",
    [eventId]
  );
  const sold = parseInt(bookingCount.rows[0].sold);

  // Build dynamic SET clause
  const setClauses: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  if (updates.title !== undefined) {
    setClauses.push(`title = $${paramIndex}`);
    values.push(updates.title);
    paramIndex++;
  }
  if (updates.description !== undefined) {
    setClauses.push(`description = $${paramIndex}`);
    values.push(updates.description);
    paramIndex++;
  }
  if (updates.category !== undefined) {
    setClauses.push(`category = $${paramIndex}`);
    values.push(updates.category);
    paramIndex++;
  }
  if (updates.date !== undefined) {
    setClauses.push(`date = $${paramIndex}`);
    values.push(updates.date);
    paramIndex++;
  }
  if (updates.location !== undefined) {
    setClauses.push(`location = $${paramIndex}`);
    values.push(updates.location);
    paramIndex++;
  }
  if (updates.total_seats !== undefined) {
    const newTotal = updates.total_seats;
    if (newTotal < sold) {
      throw new AppError(`total_seats (${newTotal}) cannot be less than sold tickets (${sold})`, 400);
    }
    setClauses.push(`total_seats = $${paramIndex}`);
    values.push(newTotal);
    paramIndex++;
    // Recalculate available_seats
    values.push(newTotal - sold);
    setClauses.push(`available_seats = $${paramIndex}`);
  }
  if (updates.price !== undefined) {
    setClauses.push(`price = $${paramIndex}`);
    values.push(updates.price);
    paramIndex++;
    // If total_seats was also updated, available_seats already reflects the change
    // If total_seats was NOT updated, we need to preserve existing available_seats logic
    // But per spec: if price changes only, available_seats stays unchanged
    // Since we only update price here, available_seats stays as-is (no change needed)
  }

  if (setClauses.length === 0) {
    throw new AppError("No fields to update", 400);
  }

  values.push(eventId);

  const setClause = setClauses.join(", ");

  const result = await pool.query(
    `UPDATE events SET ${setClause} WHERE id = $${paramIndex} RETURNING *`,
    values
  );

  return result.rows[0];
};

export const deleteEvent = async (eventId: number, deleterId: number) => {
  // First check if event exists
  const event = await pool.query("SELECT * FROM events WHERE id = $1", [eventId]);
  if (event.rows.length === 0) {
    throw new AppError("Event not found", 404);
  }

  // Check organizer permission
  if (event.rows[0].organizer_id !== deleterId) {
    throw new AppError("Not the owner of this event", 403);
  }

  // Check for confirmed bookings
  const confirmedBookings = await pool.query(
    "SELECT id FROM bookings WHERE event_id = $1 AND status = 'confirmed'",
    [eventId]
  );

  if (confirmedBookings.rows.length > 0) {
    throw new AppError("Cannot delete event with confirmed bookings", 400);
  }

  // Delete the event - cancelled bookings will be cascade deleted
  await pool.query("DELETE FROM events WHERE id = $1", [eventId]);

  return { success: true, message: "Event deleted successfully" };
};