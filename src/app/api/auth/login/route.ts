import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/db';
import User from '@/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_super_secret_jwt_key_123';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    await dbConnect();

    let user = await User.findOne({ email });
    
    // Developer helper: Auto-create admin if they login before seeding
    if (!user && email === 'admin@example.com') {
         const hashedPassword = await bcrypt.hash('password123', 10);
         user = await User.create({
            name: 'System Admin',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'admin'
         });
    } else if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 400 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 400 });
    }

    const token = jwt.sign({ userId: user._id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '1d' });

    return NextResponse.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
