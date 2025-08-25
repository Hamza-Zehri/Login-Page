import mongoose from 'mongoose';

const instructorSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    // Add email validation using a regular expression
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please fill a valid email address'
    ]
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: 'instructor'
  }
}, { timestamps: true });

const Instructor = mongoose.model('Instructor', instructorSchema);

export default Instructor;