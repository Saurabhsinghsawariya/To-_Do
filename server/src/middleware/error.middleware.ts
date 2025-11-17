import { NextFunction, Request, Response } from 'express';
import { Log } from '../models/Log.model';

// This is a simple global error handler
export const globalErrorHandler = async (
  err: Error, 
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  
  // Log the error to the database (if not already logged in controller)
  // We check for res.headersSent to avoid sending multiple responses
  if (!res.headersSent) {
    try {
      await Log.create({
        level: 'error',
        message: err.message || 'An unexpected error occurred',
        stack: err.stack,
        route: req.path,
        userId: (req as any).user?.userId, // If auth middleware ran
      });
    } catch (logErr) {
      console.error("Failed to write to log collection:", logErr);
    }

    // Send generic error response
    res.status(500).json({ message: 'Internal Server Error' });
  }
};