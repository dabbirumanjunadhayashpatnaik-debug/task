import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_super_secret_jwt_key_123';

const authenticateAdmin = async (req: Request) => {
  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.split(' ')[1];
  
  if (!token) throw new Error('Unauthorized');
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string, role: string };
    if (decoded.role !== 'admin') throw new Error('Forbidden');
    return decoded;
  } catch (e) {
    throw new Error('Invalid Token or Forbidden');
  }
};

export async function GET(req: Request) {
  try {
    await authenticateAdmin(req);
    await dbConnect();
    const users = await User.find({}).select('-password');
    return NextResponse.json(users);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function DELETE(req: Request) {
  // Utility to delete a user using search params
  try {
    await authenticateAdmin(req);
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('id');
    
    if (!userId) return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    
    await dbConnect();
    await User.findByIdAndDelete(userId);
    return NextResponse.json({ message: 'User deleted' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
