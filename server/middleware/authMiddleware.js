import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;
  if (req.cookies.jwt) {
    token = req.cookies.jwt;
  }
  
  if (!token) {
    return next(Object.assign(new Error('Not authorized to access this route'), { statusCode: 401 }));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    if (!req.user) {
      return next(Object.assign(new Error('User not found'), { statusCode: 404 }));
    }
    next();
  } catch (error) {
    return next(Object.assign(new Error('Not authorized to access this route'), { statusCode: 401 }));
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        Object.assign(
          new Error(`User role ${req.user.role} is not authorized to access this route`),
          { statusCode: 403 }
        )
      );
    }
    next();
  };
};
