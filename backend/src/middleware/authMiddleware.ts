import { Request } from 'express';
import { authenticateToken, optionalAuth } from './auth';

export const authenticate = authenticateToken;
export const optionalAuthenticate = optionalAuth;

export interface AuthRequest extends Request {
  userId?: string;
  user?: any;
}

export default authenticate;
