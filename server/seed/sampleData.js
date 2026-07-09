/**
 * Sample data seeder.
 * Run with: npm run seed  (from the server/ directory)
 * This will clear existing Users and Tasks and insert sample data.
 */
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Task = require('../models/Task');

const seedData = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await Task.deleteMany();
    await User.deleteMany();

    console.log('Creating sample users...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'Admin@123',
      role: 'admin',
      bio: 'System administrator',
    });

    const john = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'Password@123',
      role: 'user',
      bio: 'Full stack developer',
    });

    const jane = await User.create({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'Password@123',
      role: 'user',
      bio: 'Product manager',
    });

    console.log('Creating sample tasks...');
    const tasks = [
      {
        title: 'Set up project repository',
        description: 'Initialize Git repository and configure branch protection rules.',
        status: 'completed',
        priority: 'high',
        dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        owner: john._id,
        assignedTo: john._id,
        tags: ['setup', 'git'],
      },
      {
        title: 'Design database schema',
        description: 'Create MongoDB schema for users and tasks collections.',
        status: 'completed',
        priority: 'high',
        dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        owner: john._id,
        assignedTo: jane._id,
        tags: ['database', 'design'],
      },
      {
        title: 'Build authentication API',
        description: 'Implement register, login and JWT based authentication.',
        status: 'in-progress',
        priority: 'high',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        owner: john._id,
        assignedTo: john._id,
        tags: ['backend', 'auth'],
      },
      {
        title: 'Create task dashboard UI',
        description: 'Build a responsive dashboard to display and manage tasks.',
        status: 'in-progress',
        priority: 'medium',
        dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        owner: jane._id,
        assignedTo: jane._id,
        tags: ['frontend', 'ui'],
      },
      {
        title: 'Write API documentation',
        description: 'Document all REST API endpoints with request/response examples.',
        status: 'pending',
        priority: 'medium',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        owner: jane._id,
        assignedTo: null,
        tags: ['docs'],
      },
      {
        title: 'Set up CI/CD pipeline',
        description: 'Configure automated testing and deployment pipeline.',
        status: 'pending',
        priority: 'low',
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        owner: admin._id,
        assignedTo: null,
        tags: ['devops', 'ci-cd'],
      },
      {
        title: 'Fix responsive layout bugs',
        description: 'Resolve layout issues on mobile devices below 480px width.',
        status: 'pending',
        priority: 'medium',
        dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        owner: jane._id,
        assignedTo: jane._id,
        tags: ['bug', 'frontend'],
      },
      {
        title: 'Add task search and filter',
        description: 'Implement search by keyword and filter by status/priority.',
        status: 'in-progress',
        priority: 'high',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        owner: john._id,
        assignedTo: john._id,
        tags: ['backend', 'feature'],
      },
    ];

    await Task.insertMany(tasks);

    console.log('Sample data seeded successfully!');
    console.log('----------------------------------------');
    console.log('Admin login: admin@example.com / Admin@123');
    console.log('User login:  john@example.com / Password@123');
    console.log('User login:  jane@example.com / Password@123');
    console.log('----------------------------------------');

    process.exit(0);
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
