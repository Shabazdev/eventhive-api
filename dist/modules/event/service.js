"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEvent = exports.updateEvent = exports.getEventById = exports.getAllEvents = exports.createEvent = void 0;
const db_1 = __importDefault(require("../../config/db"));
const appError_1 = require("../../utils/appError");
const createEvent = async (organizerId, title, description, category, date, location, totalSeats, price) => {
    // Check if organizer exists
    const organizerCheck = await db_1.default.query("SELECT * FROM users WHERE id = $1", [organizerId]);
    if (organizerCheck.rows.length === 0) {
        throw new appError_1.AppError("Organizer not found", 404);
    }
    // Check if event title already exists for this organizer
    const existingEvent = await db_1.default.query("SELECT * FROM events WHERE title = $1 AND organizer_id = $2", [title, organizerId]);
    if (existingEvent.rows.length > 0) {
        throw new appError_1.AppError("Event title already exists for this organizer", 409);
    }
    const result = await db_1.default.query(`INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`, [title, description, category, date, location, totalSeats, totalSeats, price, organizerId]);
    return result.rows[0];
};
exports.createEvent = createEvent;
const getAllEvents = async (searchTerm) => {
    let query = "SELECT e.*, u.name as organizer_name, u.email as organizer_email FROM events e JOIN users u ON e.organizer_id = u.id";
    const params = [];
    if (searchTerm) {
        query += " WHERE LOWER(e.title) LIKE LOWER($1) OR LOWER(e.description) LIKE LOWER($1)";
        params.push(`%${searchTerm}%`);
    }
    query += " ORDER BY e.created_at DESC";
    const result = await db_1.default.query(query, params);
    return result.rows;
};
exports.getAllEvents = getAllEvents;
const getEventById = async (eventId) => {
    const result = await db_1.default.query(`SELECT e.*, u.id as organizer_id, u.name as organizer_name, u.email as organizer_email 
     FROM events e 
     JOIN users u ON e.organizer_id = u.id 
     WHERE e.id = $1`, [eventId]);
    if (result.rows.length === 0) {
        throw new appError_1.AppError("Event not found", 404);
    }
    return result.rows[0];
};
exports.getEventById = getEventById;
const updateEvent = async (eventId, updaterId, updates) => {
    // First check if event exists
    const event = await db_1.default.query("SELECT * FROM events WHERE id = $1", [eventId]);
    if (event.rows.length === 0) {
        throw new appError_1.AppError("Event not found", 404);
    }
    // Check organizer permission
    if (event.rows[0].organizer_id !== updaterId) {
        throw new appError_1.AppError("Not the owner of this event", 403);
    }
    // Count confirmed bookings for seat validation
    const bookingCount = await db_1.default.query("SELECT COALESCE(SUM(tickets_booked), 0) as sold FROM bookings WHERE event_id = $1 AND status = 'confirmed'", [eventId]);
    const sold = parseInt(bookingCount.rows[0].sold);
    // Build dynamic SET clause
    const setClauses = [];
    const values = [];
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
            throw new appError_1.AppError(`total_seats (${newTotal}) cannot be less than sold tickets (${sold})`, 400);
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
        throw new appError_1.AppError("No fields to update", 400);
    }
    values.push(eventId);
    const setClause = setClauses.join(", ");
    const result = await db_1.default.query(`UPDATE events SET ${setClause} WHERE id = $${paramIndex} RETURNING *`, values);
    return result.rows[0];
};
exports.updateEvent = updateEvent;
const deleteEvent = async (eventId, deleterId) => {
    // First check if event exists
    const event = await db_1.default.query("SELECT * FROM events WHERE id = $1", [eventId]);
    if (event.rows.length === 0) {
        throw new appError_1.AppError("Event not found", 404);
    }
    // Check organizer permission
    if (event.rows[0].organizer_id !== deleterId) {
        throw new appError_1.AppError("Not the owner of this event", 403);
    }
    // Check for confirmed bookings
    const confirmedBookings = await db_1.default.query("SELECT id FROM bookings WHERE event_id = $1 AND status = 'confirmed'", [eventId]);
    if (confirmedBookings.rows.length > 0) {
        throw new appError_1.AppError("Cannot delete event with confirmed bookings", 400);
    }
    // Delete the event - cancelled bookings will be cascade deleted
    await db_1.default.query("DELETE FROM events WHERE id = $1", [eventId]);
    return { success: true, message: "Event deleted successfully" };
};
exports.deleteEvent = deleteEvent;
//# sourceMappingURL=service.js.map