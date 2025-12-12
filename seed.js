// Seed database with example data
const mongoose = require('mongoose');
const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
require('dotenv').config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    await Enrollment.deleteMany({});

    console.log('Cleared existing data');

    // Create sample users
    const users = await User.create([
      {
        name: 'John Instructor',
        email: 'instructor@example.com',
        password: 'password123',
        role: 'instructor',
        bio: 'Experienced instructor with 10+ years in web development',
      },
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
        bio: 'Platform administrator',
      },
      {
        name: 'Jane Student',
        email: 'student1@example.com',
        password: 'password123',
        role: 'student',
        bio: 'Learning web development',
      },
      {
        name: 'Bob Student',
        email: 'student2@example.com',
        password: 'password123',
        role: 'student',
        bio: 'Aspiring developer',
      },
    ]);

    console.log(`Created ${users.length} users`);

    // Create sample courses
    const courses = await Course.create([
      {
        title: 'Introduction to Web Development',
        description: 'Learn the basics of HTML, CSS, and JavaScript',
        author: users[0]._id,
        category: 'Programming',
        level: 'Beginner',
        price: 0,
        rating: 4.5,
        duration: 480,
        isPublished: true,
        content: [
          {
            title: 'HTML Basics',
            text: 'Introduction to HTML elements',
            duration: 60,
          },
          {
            title: 'CSS Styling',
            text: 'Learn CSS fundamentals',
            duration: 90,
          },
          {
            title: 'JavaScript Basics',
            text: 'Introduction to JavaScript',
            duration: 120,
          },
        ],
      },
      {
        title: 'Advanced JavaScript',
        description: 'Master advanced JavaScript concepts and patterns',
        author: users[0]._id,
        category: 'Programming',
        level: 'Advanced',
        price: 49.99,
        rating: 4.8,
        duration: 720,
        isPublished: true,
        content: [
          {
            title: 'Async/Await',
            text: 'Understanding asynchronous programming',
            duration: 120,
          },
          {
            title: 'Design Patterns',
            text: 'Common JavaScript design patterns',
            duration: 150,
          },
          {
            title: 'Performance Optimization',
            text: 'Optimize your JavaScript code',
            duration: 180,
          },
        ],
      },
      {
        title: 'React for Beginners',
        description: 'Build interactive UIs with React',
        author: users[0]._id,
        category: 'Programming',
        level: 'Beginner',
        price: 39.99,
        rating: 4.6,
        duration: 600,
        isPublished: true,
        content: [
          {
            title: 'React Fundamentals',
            text: 'Components, props, and state',
            duration: 120,
          },
          {
            title: 'React Hooks',
            text: 'Managing state with hooks',
            duration: 150,
          },
          {
            title: 'React Router',
            text: 'Navigation in React apps',
            duration: 100,
          },
        ],
      },
      {
        title: 'UI/UX Design Principles',
        description: 'Master the fundamentals of user interface and user experience design',
        author: users[0]._id,
        category: 'Design',
        level: 'Beginner',
        price: 29.99,
        rating: 4.7,
        duration: 420,
        isPublished: true,
        content: [
          {
            title: 'Design Fundamentals',
            text: 'Color theory and typography',
            duration: 100,
          },
          {
            title: 'User Research',
            text: 'Understanding your users',
            duration: 80,
          },
          {
            title: 'Prototyping',
            text: 'Creating wireframes and prototypes',
            duration: 120,
          },
        ],
      },
    ]);

    console.log(`Created ${courses.length} courses`);

    // Create sample enrollments
    const enrollments = await Enrollment.create([
      {
        userId: users[2]._id,
        courseId: courses[0]._id,
        progress: 50,
        status: 'enrolled',
      },
      {
        userId: users[2]._id,
        courseId: courses[2]._id,
        progress: 75,
        status: 'enrolled',
      },
      {
        userId: users[3]._id,
        courseId: courses[0]._id,
        progress: 30,
        status: 'enrolled',
      },
      {
        userId: users[3]._id,
        courseId: courses[1]._id,
        progress: 100,
        status: 'completed',
      },
    ]);

    console.log(`Created ${enrollments.length} enrollments`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
