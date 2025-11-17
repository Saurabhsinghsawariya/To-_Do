import bcrypt from 'bcryptjs';
import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { Log } from '../models/Log.model'; // Import Log model
import { User } from '../models/User.model';
import { loginSchema, signupSchema } from '../utils/validationSchemas';

// Helper function for error logging
const logError = async (message: string, route: string, stack?: string) => {
  try {
    await Log.create({
      level: 'error',
      message,
      route,
      stack,
    });
  } catch (logErr) {
    console.error("Failed to write to log collection:", logErr);
  }
};


export const signup = async (req: Request, res: Response, next: NextFunction) => {
  const route = '/api/auth/signup';
  try {
    // 1. Validate input
    const { name, email, password } = signupSchema.parse(req.body);

    // 2. Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already in use' });
    }

    // 3. Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // 4. Create new user
    const newUser = new User({
      name,
      email,
      passwordHash,
    });
    await newUser.save();

    // 5. Generate JWT (Do this on login, or here if you want to auto-login)
    // For signup, let's just return success and have them log in.
    res.status(201).json({ message: 'User created successfully' });

  } catch (error) {
    // Zod validation error
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation failed', errors: error.errors });
    }
    // Other errors
    await logError(String(error), route, (error as Error).stack);
    next(error); // Pass to global error handler
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  const route = '/api/auth/login';
  try {
    // 1. Validate input
    const { email, password } = loginSchema.parse(req.body);

    // 2. Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 3. Check password
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 4. Generate JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET as string, // Make sure JWT_SECRET is in your .env
      { expiresIn: '1h' }
    );

    // 5. Send response
    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation failed', errors: error.errors });
    }
    await logError(String(error), route, (error as Error).stack);
    next(error);
  }
};