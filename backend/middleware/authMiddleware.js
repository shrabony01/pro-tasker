// Import jsonwebtoken to verify incoming JWTs and User model to look up the authenticated user
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Auth Middleware (protect)
 * Protects private routes by reading the "Authorization: Bearer <token>" header,
 * verifying the JWT signature, and attaching the logged-in user (without password)
 * to req.user so downstream controllers know who made the request.
 */