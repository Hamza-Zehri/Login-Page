import 'dotenv/config'; // To load environment variables from .env file
import { MongoClient } from 'mongodb';
import bcrypt from 'bcrypt';

// --- Configuration ---
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017'; // Using 127.0.0.1 is often more reliable than 'localhost'
const DB_NAME = 'login_system'; // Change this to your database name if different
const COLLECTION_NAME = 'users'; // Change this to your users collection name if different

const ADMIN_USER = {
    fullName: 'Administrator',
    email: 'admin@example.com',
    password: 'adminpassword', // Choose a strong password for production
    role: 'admin'
};
// ---------------------

async function seedAdminUser() {
    // The useNewUrlParser and useUnifiedTopology options are deprecated and no longer needed.
    const client = new MongoClient(MONGO_URI);

    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(DB_NAME);
        const usersCollection = db.collection(COLLECTION_NAME);

        // Check if an admin user already exists
        const existingAdmin = await usersCollection.findOne({ role: 'admin' });

        if (existingAdmin) {
            console.log('Admin user already exists.');
            return;
        }

        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(ADMIN_USER.password, saltRounds);

        await usersCollection.insertOne({
            fullName: ADMIN_USER.fullName,
            email: ADMIN_USER.email,
            password: hashedPassword,
            role: ADMIN_USER.role,
            createdAt: new Date()
        });
        console.log('✅ Admin user created successfully!');
        console.log(`   Email: ${ADMIN_USER.email}`);
        console.log(`   Password: ${ADMIN_USER.password}`);

    } catch (error) {
        console.error('Error seeding admin user:', error);
    } finally {
        await client.close();
        console.log('MongoDB connection closed.');
    }
}

seedAdminUser();