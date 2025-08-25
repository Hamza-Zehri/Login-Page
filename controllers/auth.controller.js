import Student from '../models/student.model.js';
import Instructor from '../models/instructor.model.js';
import Admin from '../models/admin.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pdfkit from 'pdfkit';

/**
 * Handles new user registration (student, instructor, admin).
 */
export const register = async (req, res) => {
  try {
    const { fullName, username, email, password, role } = req.body;

    if (!fullName || !username || !email || !password || !role) {
      return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    let existingUser ;
    switch (role) {
      case 'student':
        existingUser  = await Student.findOne({ email });
        break;
      case 'instructor':
        existingUser  = await Instructor.findOne({ email });
        break;
      case 'admin':
        existingUser  = await Admin.findOne({ email });
        break;
      default:
        return res.status(400).json({ message: 'Invalid role specified.' });
    }

    if (existingUser ) {
      return res.status(400).json({ message: `A user with this email already exists in the ${role} role.` });
    }

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    let newUser ;
    switch (role) {
      case 'student':
        newUser  = new Student({ fullName, username, email, password: hashedPassword });
        break;
      case 'instructor':
        newUser  = new Instructor({ fullName, email, password: hashedPassword });
        break;
      case 'admin':
        newUser  = new Admin({ fullName, email, password: hashedPassword });
        break;
    }

    const savedUser  = await newUser .save();

    // Around line 56-65, update the response:
    res.status(201).json({
      message: `${role.charAt(0).toUpperCase() + role.slice(1)} account created successfully!`,
      userId: savedUser._id,
      id: savedUser._id,
      fullName: savedUser.fullName,
      email: savedUser.email,
      ...(role === 'student' && { 
        username: savedUser.username,
        studentId: savedUser.studentId
      })
    });

  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ message: 'Something went wrong during registration.' });
  }
};

/**
 * Handles user login (student, instructor, admin) and JWT token generation.
 */
export const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ message: 'Please provide username/email and password.' });
    }

    // Define user models to search through
    const userModels = [
      { model: Student, role: 'student' },
      { model: Instructor, role: 'instructor' },
      { model: Admin, role: 'admin' }
    ];

    let user = null;
    let userRole = null;

    // Sequentially search for the user in each model
    for (const { model, role } of userModels) {
      const query = role === 'student'
        ? { $or: [{ email: identifier }, { username: identifier }] }
        : { email: identifier };

      const foundUser = await model.findOne(query);
      if (foundUser) {
        user = foundUser;
        userRole = role;
        break; // User found, exit loop
      }
    }

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const jwtExpiration = process.env.JWT_EXPIRATION || '1h';
    const token = jwt.sign({ email: user.email, id: user._id, role: userRole }, process.env.JWT_SECRET, { expiresIn: jwtExpiration });

    // Fixed response structure
    const result = {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: userRole, // This is the key fix
      ...(userRole === 'student' && { studentId: user.studentId, username: user.username })
    };

    res.status(200).json({ result, token, role: userRole }); // Added role to response

  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: "Something went wrong during login." });
  }
};
