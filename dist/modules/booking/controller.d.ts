import { Request, Response, NextFunction } from "express";
import { authenticateToken } from "../../middleware/auth.middleware";
export declare const createBookingCtrl: (typeof authenticateToken | ((req: Request, res: Response, next: NextFunction) => Promise<void>))[];
export declare const getUserBookingsCtrl: (typeof authenticateToken | ((req: Request, res: Response, next: NextFunction) => Promise<void>))[];
export declare const cancelBookingCtrl: (typeof authenticateToken | ((req: Request, res: Response, next: NextFunction) => Promise<void>))[];
