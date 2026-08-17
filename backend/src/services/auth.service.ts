import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository, CreateUserData } from '../repositories/user.repository.js';
import { AppError } from '../utils/app-error.js';
import { HTTP_STATUS, ERROR_CODES } from '../constants/index.js';
import { config } from '../config/env.js';
import { UserEntity } from '../types/index.js';

export class AuthService {
  async register(data: CreateUserData): Promise<{ user: Omit<UserEntity, 'password_hash'>; token: string }> {
    const existingEmail = await userRepository.findByEmail(data.email);
    if (existingEmail) {
      throw new AppError('Email address is already registered', HTTP_STATUS.CONFLICT, ERROR_CODES.CONFLICT);
    }

    const existingPhone = await userRepository.findByPhone(data.phone);
    if (existingPhone) {
      throw new AppError('Phone number is already registered', HTTP_STATUS.CONFLICT, ERROR_CODES.CONFLICT);
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(data.password_hash, salt);

    const newUser = await userRepository.create({
      ...data,
      password_hash,
    });

    const token = this.generateToken(newUser.id, newUser.role);
    const { password_hash: _, ...userWithoutPassword } = newUser;

    return { user: userWithoutPassword, token };
  }

  async login(emailOrPhone: string, password: string): Promise<{ user: Omit<UserEntity, 'password_hash'>; token: string }> {
    let user = await userRepository.findByEmail(emailOrPhone);
    if (!user) {
      user = await userRepository.findByPhone(emailOrPhone);
    }

    if (!user) {
      throw new AppError('Invalid credentials', HTTP_STATUS.UNAUTHORIZED, ERROR_CODES.UNAUTHORIZED);
    }

    if (user.status === 'SUSPENDED' || user.status === 'INACTIVE') {
      throw new AppError('Account is inactive or suspended', HTTP_STATUS.FORBIDDEN, ERROR_CODES.FORBIDDEN);
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      throw new AppError('Invalid credentials', HTTP_STATUS.UNAUTHORIZED, ERROR_CODES.UNAUTHORIZED);
    }

    await userRepository.updateLastLogin(user.id);
    const token = this.generateToken(user.id, user.role);

    const { password_hash: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  private generateToken(userId: string, role: string): string {
    return jwt.sign({ id: userId, role }, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn,
    });
  }
}

export const authService = new AuthService();
