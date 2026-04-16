const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = "mongodb://localhost:27017/AWT";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' },
}, { timestamps: true });

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  deadline: { type: Date, required: true },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    
    const User = mongoose.models.User || mongoose.model('User', UserSchema);
    const Task = mongoose.models.Task || mongoose.model('Task', TaskSchema);

    await User.deleteMany({});
    await Task.deleteMany({});
    console.log("Cleared old database records inside AWT DB...");

    const hashedPassword = await bcrypt.hash('password123', 10);

    const userYash = await User.create({
      name: 'yash',
      email: 'yash@example.com',
      password: hashedPassword,
      role: 'user'
    });
    console.log("Created User: yash@example.com / password123");

    const adminUser = await User.create({
      name: 'System Admin',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log("Created Admin: admin@example.com / password123");

    await Task.insertMany([
      {
        title: 'Complete AWT Submission',
        subject: 'College',
        deadline: new Date(Date.now() + 86400000 * 2), // in 2 days
        priority: 'high',
        status: 'pending',
        userId: userYash._id
      },
      {
        title: 'React JS Project Fixes',
        subject: 'Coding',
        deadline: new Date(Date.now() + 86400000), // tomorrow
        priority: 'medium',
        status: 'in-progress',
        userId: userYash._id
      },
      {
        title: 'Design Logo Mockups',
        subject: 'Design',
        deadline: new Date(Date.now() + 86400000 * 3), // in 3 days
        priority: 'low',
        status: 'pending',
        userId: adminUser._id // Give admin a task just to show multi-user functionality
      }
    ]);
    console.log("Successfully inserted demo tasks into AWT DB!");

  } catch (err) {
    console.error("Seeding Error: ", err);
  } finally {
    mongoose.disconnect();
  }
}

seed();
