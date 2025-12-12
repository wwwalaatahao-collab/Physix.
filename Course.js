// Course Schema - defines course data structure
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    // Course title
    title: {
      type: String,
      required: [true, 'Please provide a course title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    // Course description
    description: {
      type: String,
      required: [true, 'Please provide a course description'],
      maxlength: [1000, 'Description cannot be more than 1000 characters'],
    },
    // Course content (lessons, modules)
    content: [
      {
        lessonId: mongoose.Schema.Types.ObjectId,
        title: String,
        videoUrl: String,
        text: String,
        duration: Number, // in minutes
      },
    ],
    // Course author/instructor
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    // Course category
    category: {
      type: String,
      enum: ['Programming', 'Design', 'Business', 'Science', 'Mathematics', 'Language', 'Other'],
      default: 'Other',
    },
    // Difficulty level
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
    // Course price
    price: {
      type: Number,
      default: 0,
      min: 0,
    },
    // Course rating
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    // Number of students enrolled
    enrolledStudents: {
      type: Number,
      default: 0,
    },
    // Course duration
    duration: {
      type: Number,
      default: 0, // in minutes
    },
    // Course image/thumbnail
    thumbnail: {
      type: String,
      default: null,
    },
    // Course status
    isPublished: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
