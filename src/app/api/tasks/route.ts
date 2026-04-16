import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Task from '@/models/Task';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_super_secret_jwt_key_123';

const authenticate = async (req: Request) => {
  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.split(' ')[1];
  
  if (!token) throw new Error('Unauthorized');
  
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string, role: string };
  } catch (e) {
    throw new Error('Invalid Token');
  }
};

export async function GET(req: Request) {
  try {
    const user = await authenticate(req);
    await dbConnect();
    const tasks = await Task.find({ userId: user.userId }).sort({ deadline: 1 });
    return NextResponse.json(tasks);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await authenticate(req);
    const body = await req.json();
    await dbConnect();
    const task = await Task.create({ ...body, userId: user.userId });
    return NextResponse.json(task, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
