import { Request, Response, NextFunction } from "express";
import { registerUser, loginUser } from "./service";
import { signupSchema, loginSchema } from "./validation";

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = signupSchema.parse(req.body);
    const { user, token } = await registerUser(validated.name, validated.email, validated.password, validated.role);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
    });
  } catch (error: any) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = loginSchema.parse(req.body);
    const { user, token } = await loginUser(validated.email, validated.password);
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (error: any) {
    next(error);
  }
};