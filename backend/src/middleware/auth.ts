import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

// Middleware to verify JWT
export function authMiddleware(req: any, res: any, next: any) {
  console.log('🔍 Auth middleware called for:', req.method, req.path);
  console.log('🔍 Authorization header:', req.headers.authorization ? 'Present' : 'Missing');
  
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    console.log('❌ No valid authorization header');
    return res.status(401).json({ message: 'No token' });
  }
  
  const token = auth.split(' ')[1];
  console.log('🔍 Token received:', token.substring(0, 20) + '...');
  console.log('🔍 JWT_SECRET being used:', JWT_SECRET.substring(0, 10) + '...');
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('✅ Token verified successfully:', decoded);
    req.user = decoded;
    next();
  } catch (error) {
    console.log('❌ Token verification failed:', error instanceof Error ? error.message : 'Unknown error');
    res.status(401).json({ message: 'Invalid token' });
  }
}
