import express, { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { requireRole } from '../middleware/role';
import { authMiddleware } from '../middleware/auth';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import { sendPhoneNotification } from '../utils/notifications';

// AuthRequest interface for req.user
interface AuthRequest extends Request {
  user?: any;
}

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

// Real sendEmail utility using nodemailer
async function sendEmail(to: string, subject: string, text: string) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject,
    text,
  });
}

// Get all users (admin only)
router.get('/', authMiddleware, requireRole('admin'), async (req: AuthRequest, res: Response) => {
  const users = await User.find().select('-password');
  res.json(users);
});

// Get unverified users (admin only)
router.get('/unverified', authMiddleware, requireRole('admin'), async (req: AuthRequest, res: Response) => {
  const users = await User.find({ isVerified: false }).select('-password');
  res.json(users);
});

// Get current user (authenticated)
router.get('/me', authMiddleware, async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.user?.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// PATCH /api/users/:id/verify - Verify a user (admin only)
router.patch('/:id/verify', authMiddleware, requireRole('admin'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { isVerified, role } = req.body;
    
    const user = await User.findByIdAndUpdate(
      id,
      { 
        isVerified: isVerified !== undefined ? isVerified : true,
        role: role || 'viewer',
        verifiedBy: req.user?.email,
        verifiedAt: new Date()
      },
      { new: true, runValidators: true }
    );
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    console.error('Error verifying user:', err);
    res.status(400).json({ error: 'Failed to verify user' });
  }
});

// DELETE /api/users/:id - Delete a user (admin only)
router.delete('/:id', authMiddleware, requireRole('admin'), async (req: AuthRequest, res: Response) => {
  const user = await User.findByIdAndDelete(req.params.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'User deleted', user });
});

export default router; 