import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'; // A library for hashing passwords

const userSchema = new mongoose.Schema({
  // --- Common Account Credentials (from login & registration) ---
  username: {
    type: String,
    required: [true, 'Username is required.'],
    unique: true,
    trim: true,
    lowercase: true,
    index: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required.'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/.+\@.+\..+/, 'Please enter a valid email address.'],
    index: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required.'],
    minlength: [6, 'Password must be at least 6 characters long.'],
  },
  role: {
    type: String,
    required: true,
    enum: ['student', 'instructor', 'admin'],
    default: 'student',
  },

  // --- Personal & Academic Details (from student registration form) ---
  fullName: {
    type: String,
    required: [true, 'Full name is required.'],
    trim: true,
  },
  dob: { // Date of Birth
    type: Date,
    required: function() { return this.role === 'student'; },
  },
  gender: {
    type: String,
    enum: ['Female', 'Male', 'Other', 'Prefer not to say'],
    required: function() { return this.role === 'student'; },
  },
  phone: {
    type: String,
    trim: true,
  },
  studentId: {
    type: String,
    unique: true,
    trim: true,
    // Conditionally required and sparse to allow multiple nulls for non-students
    required: function() { return this.role === 'student'; },
    sparse: true,
    index: true,
  },
  program: { // e.g., BS Computer Science
    type: String,
    trim: true,
    required: function() { return this.role === 'student'; },
  },
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Mongoose middleware (pre-save hook) to hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password for login
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;