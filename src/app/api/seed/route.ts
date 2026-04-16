import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import Task from '@/models/Task';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    await dbConnect();
    
    // Clear existing items
    await User.deleteMany({});
    await Task.deleteMany({});
    
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    // Create Demo User Yash
    const userYash = await User.create({
      name: 'yash',
      email: 'yash@example.com',
      password: hashedPassword,
      role: 'user'
    });

    // Create Admin User
    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });
    
    // Create Demo Tasks
    const tasks = await Task.insertMany([
      {
        title: 'Create prototype for shop app',
        subject: 'Mobile App',
        deadline: new Date(Date.now() + 86400000 * 2), // in 2 days
        priority: 'high',
        status: 'pending',
        userId: userYash._id
      },
      {
        title: 'Complete Landing Page',
        subject: 'Website',
        deadline: new Date(Date.now() + 86400000 * 3),
        priority: 'medium',
        status: 'completed',
        userId: userYash._id
      },
      {
        title: 'Icon set for Yoga app',
        subject: 'Design',
        deadline: new Date(Date.now() + 86400000), // tomorrow
        priority: 'high',
        status: 'in-progress',
        userId: userYash._id
      },
      {
        title: 'Database Architecture',
        subject: 'Backend',
        deadline: new Date(Date.now() + 86400000 * 5),
        priority: 'low',
        status: 'pending',
        userId: userYash._id
      }
    ]);

    return NextResponse.json({ message: 'Database seeded successfully', user, tasksCount: tasks.length });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Error seeding database' }, { status: 500 });
  }
}
