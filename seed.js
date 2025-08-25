import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

// Load environment variables from .env file
dotenv.config();

// --- IMPORTANT: IMPORT YOUR MODELS HERE ---
// You'll need to adjust the path to where your models are located.
// Since your package.json has "type": "module", make sure to include the .js extension.
// For example:
// import User from '../models/User.js';

// --- FAKE MODEL FOR DEMONSTRATION ---
// If you don't have a User model yet, you can use this as a placeholder.
// Remember to replace it with your actual model definition.
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);
// --- END OF FAKE MODEL ---

const seedDatabase = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('MONGO_URI not found in .env file. Please add it.');
    process.exit(1);
  }

  try {
    // Connect to MongoDB
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected for seeding...');

    // --- SEEDING LOGIC ---

    // 1. Clear existing data
    await User.deleteMany({});
    console.log('Existing users cleared.');

    // 2. Create sample data
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const usersToCreate = [
      {
        username: 'admin',
        email: 'admin@example.com',
        password: hashedPassword,
      },
      {
        username: 'student',
        email: 'student@example.com',
        password: hashedPassword,
      },
    ];

    // 3. Insert new data
    await User.insertMany(usersToCreate);
    console.log('✅ Sample users have been seeded!');

  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  } finally {
    // Disconnect from MongoDB
    await mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
};

seedDatabase();