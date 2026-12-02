import { Request, Response, NextFunction } from "express";
import { AppError } from "../../utils/appError";
import { createEvent, getAllEvents, getEventById, updateEvent, deleteEvent } from "./service";
import { authenticateToken, authorizeRoles } from "../../middleware/auth.middleware";

export const createEventCtrl = [
  authenticateToken,
  authorizeRoles("organizer"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const organizerId = (req as any).user.id;
      const {
        title,
        description,
        category,
        date,
        location,
        total_seats,
        price,
      } = req.body;

      if (!title || !description || !category || !date || !location || total_seats === undefined || price === undefined) {
        throw new AppError("All fields are required: title, description, category, date, location, total_seats, price", 400);
      }

      const event = await createEvent(
        organizerId,
        title,
        description,
        category,
        date,
        location,
        total_seats,
        price
      );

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
    } catch (error: any) {
      next(error);
    }
  },
];

export const getAllEventsCtrl = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const searchTerm = req.query.search as string | undefined;
    const events = await getAllEvents(searchTerm);
    
    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: events,
    });
  } catch (error: any) {
    next(error);
  }
};

export const getEventByIdCtrl = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const eventId = parseInt(req.params.id as string);
    const event = await getEventById(eventId);
    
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
  } catch (error: any) {
    next(error);
  }
};

export const updateEventCtrl = [
  authenticateToken,
  authorizeRoles("organizer"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const eventId = parseInt(req.params.id as string);
      const updaterId = (req as any).user.id;
      const updates = req.body;

      const event = await updateEvent(eventId, updaterId, updates);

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
    } catch (error: any) {
      next(error);
    }
  },
];

export const deleteEventCtrl = [
  authenticateToken,
  authorizeRoles("organizer"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const eventId = parseInt(req.params.id as string);
      const deleterId = (req as any).user.id;

      await deleteEvent(eventId, deleterId);

      res.status(200).json({
        success: true,
        message: "Event deleted successfully",
        data: null,
      });
    } catch (error: any) {
      next(error);
    }
  },
];