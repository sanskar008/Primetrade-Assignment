import jwt, { Secret } from "jsonwebtoken";
import User, { UserRole } from "../models/User";
import { AppError } from "../middlewares/errorHandler";
import { RegisterInput, LoginInput } from "../validators/auth.validator";
import logger from "../utils/logger";

/**
 * Safe response type (avoid returning Sequelize instance)
 */
type AuthResponseUser = {
  id: number;
  email: string;
  role: UserRole;
  createdAt: Date;
};

export class AuthService {
  private generateToken(user: User): string {
    const secret = process.env.JWT_SECRET as Secret;

    if (!secret) {
      throw new AppError("JWT_SECRET is not defined", 500);
    }

    return jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      secret,
      {
        expiresIn: process.env.JWT_EXPIRE || "7d",
      },
    );
  }

  async register(
    data: RegisterInput,
  ): Promise<{ user: AuthResponseUser; token: string }> {
    const existingUser = await User.findOne({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new AppError("User already exists with this email", 409);
    }

    const user = await User.create({
      email: data.email,
      password: data.password,
      role: (data.role as UserRole) ?? UserRole.USER,
    });

    const token = this.generateToken(user);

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

  async login(
    data: LoginInput,
  ): Promise<{ user: AuthResponseUser; token: string }> {
    const user = await User.findOne({
      where: { email: data.email },
    });

    if (!user) {
      throw new AppError("Invalid credentials", 401);
    }

    const isPasswordValid = await user.comparePassword(data.password);

    if (!isPasswordValid) {
      throw new AppError("Invalid credentials", 401);
    }

    const token = this.generateToken(user);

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
