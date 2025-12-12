// Enrollment Schema - tracks student course enrollments
const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema(
  {
    // Student ID
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    // Course ID
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    // Enrollment date
    enrollmentDate: {
      type: Date,
      default: Date.now,
    },
    // Progress tracking
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    // Completed lessons
    completedLessons: [
      {
        lessonId: mongoose.Schema.Types.ObjectId,
        completedAt: Date,
      },
    ],
    // Status
    status: {
      type: String,
      enum: ['enrolled', 'completed', 'dropped'],
      default: 'enrolled',
    },
  },
  { timestamps: true }
);

// Ensure unique enrollment (user can only enroll once per course)
enrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);
