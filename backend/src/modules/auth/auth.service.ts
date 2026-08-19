import { authRepository } from './auth.repository.js';
import { hashPassword, comparePassword } from '../../utils/password.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../../utils/jwt.js';
import { ConflictError, AuthenticationError, NotFoundError } from '../../utils/errors.js';
import { SafeUser, TokenPair } from './auth.types.js';

export class AuthService {
  async register(data: { name: string; email: string; phone: string; password: string; role?: string }): Promise<{ user: SafeUser; tokens: TokenPair }> {
    const existingEmail = await authRepository.findByEmail(data.email);
    if (existingEmail) {
      throw new ConflictError('Email address is already registered');
    }

    const existingPhone = await authRepository.findByPhone(data.phone);
    if (existingPhone) {
      throw new ConflictError('Phone number is already registered');
    }

    // Only allow CUSTOMER or COLLECTOR roles from registration — everything else defaults to CUSTOMER
    const allowedRoles = ['CUSTOMER', 'COLLECTOR'];
    const role = data.role && allowedRoles.includes(data.role.toUpperCase())
      ? data.role.toUpperCase()
      : 'CUSTOMER';

    const password_hash = await hashPassword(data.password);
    const newUser = await authRepository.createUser({
      name: data.name,
      email: data.email,
      phone: data.phone,
      password_hash,
      role,
    });

    const accessToken = generateAccessToken(newUser.id, newUser.role);
    const refreshToken = generateRefreshToken(newUser.id, newUser.role);

    const { password_hash: _, ...userWithoutPassword } = newUser;
    return { user: userWithoutPassword, tokens: { accessToken, refreshToken } };
  }

  async login(loginStr: string, passwordStr: string): Promise<{ user: SafeUser; tokens: TokenPair }> {
    let user = await authRepository.findByEmail(loginStr);
    if (!user) {
      user = await authRepository.findByPhone(loginStr);
    }

    if (!user) {
      throw new AuthenticationError('Invalid login credentials');
    }

    if (user.status === 'SUSPENDED' || user.status === 'INACTIVE') {
      throw new AuthenticationError('Account is inactive or suspended');
    }

    const isMatch = await comparePassword(passwordStr, user.password_hash);
    if (!isMatch) {
      throw new AuthenticationError('Invalid login credentials');
    }

    await authRepository.updateLastLogin(user.id);

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id, user.role);

    const { password_hash: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, tokens: { accessToken, refreshToken } };
  }

  async refreshToken(token: string): Promise<{ accessToken: string }> {
    try {
      const payload = verifyRefreshToken(token);
      const user = await authRepository.findById(payload.sub);
      if (!user || user.status !== 'ACTIVE') {
        throw new AuthenticationError('Invalid refresh token');
      }

      const accessToken = generateAccessToken(user.id, user.role);
      return { accessToken };
    } catch (error) {
      throw new AuthenticationError('Invalid or expired refresh token');
    }
  }

  async getCurrentUser(userId: string): Promise<SafeUser> {
    const user = await authRepository.findById(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    const { password_hash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

export const authService = new AuthService();
