import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Task from '@/models/Task';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_super_secret_jwt_key_123';

const authenticateAdmin = async (req: Request) => {
  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.split(' ')[1];
  
  if (!token) throw new Error('Unauthorized');
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string, role: string };
    if (decoded.role !== 'admin') throw new Error('Forbidden: Not an admin');
    return decoded;
  } catch (e) {
    throw new Error('Invalid Token or Forbidden');
  }
};

export async function GET(req: Request) {
  try {
    await authenticateAdmin(req);
    await dbConnect();
    const tasks = await Task.find({}).populate('userId', 'name email').sort({ createdAt: -1 });
    return NextResponse.json(tasks);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
