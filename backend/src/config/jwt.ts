import jwt from 'jwt-simple';

export const generateToken = (id: string): string => {
  const payload = {
    id,
    iat: Math.floor(Date.now() / 1000),
  };
  return jwt.encode(payload, process.env.JWT_SECRET || 'secret');
};

export const verifyToken = (token: string): any => {
  try {
    return jwt.decode(token, process.env.JWT_SECRET || 'secret');
  } catch (error) {
    return null;
  }
};
