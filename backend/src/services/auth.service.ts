import { Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { AppError } from '../middlewares/errorHandler';
import { RegisterInput, LoginInput } from '../validators/auth.validator';
import logger from '../utils/logger';

export class AuthService {
  private generateToken(userId: number): string {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET || '', {
      expiresIn: process.env.JWT_EXPIRE || '7d',
    });
  }

  async register(data: RegisterInput): Promise<{ user: Partial<User>; token: string }> {
    const existingUser = await User.findOne({ where: { email: data.email } });

    if (existingUser) {
      throw new AppError('User already exists with this email', 409);
    }

    const user = await User.create({
      email: data.email,
      password: data.password,
      role: data.role || 'USER',
    });

    const token = this.generateToken(user.id);

    logger.info(`New user registered: ${user.email}`);

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
      token,
    };
  }

  async login(data: LoginInput): Promise<{ user: Partial<User>; token: string }> {
    const user = await User.findOne({ where: { email: data.email } });

    if (!user) {
      throw new AppError('Invalid credentials', 401);
    }

    const isPasswordValid = await user.comparePassword(data.password);

    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401);
    }

    const token = this.generateToken(user.id);

    logger.info(`User logged in: ${user.email}`);

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
      token,
    };
  }
}
