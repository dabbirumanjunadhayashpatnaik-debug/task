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

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const user = await authenticate(req);
    const body = await req.json();
    const params = await props.params;
    await dbConnect();
    
    // Admins can update any task, users can only update their own
    const query = user.role === 'admin' ? { _id: params.id } : { _id: params.id, userId: user.userId };
    
    const task = await Task.findOneAndUpdate(
      query,
      { $set: body },
      { new: true }
    );
    
    if (!task) return NextResponse.json({ message: 'Task not found' }, { status: 404 });
    return NextResponse.json(task);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const user = await authenticate(req);
    const params = await props.params;
    await dbConnect();
    
    const query = user.role === 'admin' ? { _id: params.id } : { _id: params.id, userId: user.userId };
    const task = await Task.findOneAndDelete(query);
    
    if (!task) return NextResponse.json({ message: 'Task not found' }, { status: 404 });
    return NextResponse.json({ message: 'Task deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
