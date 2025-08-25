import mongoose from 'mongoose';

// A simple counter model to generate sequential student IDs
const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 }
});
const Counter = mongoose.model('Counter', counterSchema);

const studentSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  studentId: {
    type: String,
    unique: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: 'student'
  }
}, { timestamps: true });

// Middleware to generate a custom student ID before saving
studentSchema.pre('save', async function(next) {
  if (this.isNew) {
    try {
      const counter = await Counter.findByIdAndUpdate(
        { _id: 'studentId' },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
      );
      const year = new Date().getFullYear().toString().slice(-2);
      const seqPadded = String(counter.seq).padStart(2, '0');
      this.studentId = `BUETK/${year}SE${seqPadded}`;
    } catch (error) {
      return next(error);
    }
  }
  next();
});

const Student = mongoose.model('Student', studentSchema);

export default Student;