"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEventCtrl = exports.updateEventCtrl = exports.getEventByIdCtrl = exports.getAllEventsCtrl = exports.createEventCtrl = void 0;
const appError_1 = require("../../utils/appError");
const service_1 = require("./service");
const auth_middleware_1 = require("../../middleware/auth.middleware");
exports.createEventCtrl = [
    auth_middleware_1.authenticateToken,
    (0, auth_middleware_1.authorizeRoles)("organizer"),
    async (req, res, next) => {
        try {
            const organizerId = req.user.id;
            const { title, description, category, date, location, total_seats, price, } = req.body;
            if (!title || !description || !category || !date || !location || total_seats === undefined || price === undefined) {
                throw new appError_1.AppError("All fields are required: title, description, category, date, location, total_seats, price", 400);
            }
            const event = await (0, service_1.createEvent)(organizerId, title, description, category, date, location, total_seats, price);
            res.status(201).json({
                success: true,
                message: "Event created successfully",
                data: {
                    id: event.id,
                    title: event.title,
                    description: event.description,
                    category: event.category,
                    date: event.date,
                    location: event.location,
                    total_seats: event.total_seats,
                    available_seats: event.available_seats,
                    price: event.price.toString(),
                    organizer_id: event.organizer_id,
                    created_at: event.created_at,
                    updated_at: event.updated_at,
                },
            });
        }
        catch (error) {
            next(error);
        }
    },
];
const getAllEventsCtrl = async (req, res, next) => {
    try {
        const searchTerm = req.query.search;
        const events = await (0, service_1.getAllEvents)(searchTerm);
        res.status(200).json({
            success: true,
            message: "Events retrieved successfully",
            data: events,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllEventsCtrl = getAllEventsCtrl;
const getEventByIdCtrl = async (req, res, next) => {
    try {
        const eventId = parseInt(req.params.id);
        const event = await (0, service_1.getEventById)(eventId);
        res.status(200).json({
            success: true,
            message: "Event retrieved successfully",
            data: {
                id: event.id,
                title: event.title,
                description: event.description,
                category: event.category,
                date: event.date,
                location: event.location,
                total_seats: event.total_seats,
                available_seats: event.available_seats,
                price: event.price,
                organizer_id: event.organizer_id,
                organizer: {
                    id: event.organizer_id,
                    name: event.organizer_name,
                    email: event.organizer_email,
                },
                created_at: event.created_at,
                updated_at: event.updated_at,
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getEventByIdCtrl = getEventByIdCtrl;
exports.updateEventCtrl = [
    auth_middleware_1.authenticateToken,
    (0, auth_middleware_1.authorizeRoles)("organizer"),
    async (req, res, next) => {
        try {
            const eventId = parseInt(req.params.id);
            const updaterId = req.user.id;
            const updates = req.body;
            const event = await (0, service_1.updateEvent)(eventId, updaterId, updates);
            res.status(200).json({
                success: true,
                message: "Event updated successfully",
                data: {
                    id: event.id,
                    title: event.title,
                    description: event.description,
                    category: event.category,
                    date: event.date,
                    location: event.location,
                    total_seats: event.total_seats,
                    available_seats: event.available_seats,
                    price: event.price,
                    organizer_id: event.organizer_id,
                    created_at: event.created_at,
                    updated_at: event.updated_at,
                },
            });
        }
        catch (error) {
            next(error);
        }
    },
];
exports.deleteEventCtrl = [
    auth_middleware_1.authenticateToken,
    (0, auth_middleware_1.authorizeRoles)("organizer"),
    async (req, res, next) => {
        try {
            const eventId = parseInt(req.params.id);
            const deleterId = req.user.id;
            await (0, service_1.deleteEvent)(eventId, deleterId);
            res.status(200).json({
                success: true,
                message: "Event deleted successfully",
                data: null,
            });
        }
        catch (error) {
            next(error);
        }
    },
];
//# sourceMappingURL=controller.js.map