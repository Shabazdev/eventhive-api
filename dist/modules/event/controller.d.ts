import { Request, Response, NextFunction } from "express";
import { authenticateToken } from "../../middleware/auth.middleware";
export declare const createEventCtrl: (typeof authenticateToken | ((req: Request, res: Response, next: NextFunction) => Promise<void>))[];
export declare const getAllEventsCtrl: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getEventByIdCtrl: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateEventCtrl: (typeof authenticateToken | ((req: Request, res: Response, next: NextFunction) => Promise<void>))[];
export declare const deleteEventCtrl: (typeof authenticateToken | ((req: Request, res: Response, next: NextFunction) => Promise<void>))[];
