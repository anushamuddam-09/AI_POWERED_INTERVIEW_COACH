import { Request, Response } from 'express';
import { User } from '../models/User';
import { generateToken } from '../config/jwt';
import { hashPassword, comparePassword, validatePassword } from '../services/passwordService';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      name,
      email,
      username,
      mobile,
      password,
      currentRole,
      targetRole,
      experience,
      skills,
      education,
    } = req.body;

    // Check password strength
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      res.status(400).json({ errors: passwordValidation.errors });
      return;
    }

    // Check if user exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      res.status(400).json({
        message: 'Email or username already exists',
      });
      return;
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = new User({
      name,
      email,
      username,
      mobile,
      password: hashedPassword,
      currentRole: currentRole || 'Fresher',
      targetRole,
      experience: experience || 0,
      skills: skills || [],
      education: education || '',
      profileCompletion: 20,
    });

    await user.save();

    const token = generateToken(user._id.toString());

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { emailOrUsername, password } = req.body;

    console.log('Login attempt:', { emailOrUsername });

    // Find user by email or username
    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }],
    }).select('+password');

    console.log('User found:', user ? 'Yes' : 'No');
    if (user) {
      console.log('User password exists:', !!user.password);
      console.log('User password length:', user.password?.length);
    }

    if (!user) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    // Check password
    const passwordMatch = await comparePassword(password, user.password);
    console.log('Password match:', passwordMatch);
    
    if (!passwordMatch) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const token = generateToken(user._id.toString());

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

// Test endpoint to create a demo user
export const createDemoUser = async (req: Request, res: Response): Promise<void> => {
  try {
    // Check if demo user already exists
    const existingUser = await User.findOne({ email: 'demo@elevateai.com' });
    
    if (existingUser) {
      res.status(200).json({
        message: 'Demo user already exists',
        email: 'demo@elevateai.com',
        password: 'Demo@1234',
      });
      return;
    }

    const hashedPassword = await hashPassword('Demo@1234');
    
    const demoUser = new User({
      name: 'Demo User',
      email: 'demo@elevateai.com',
      username: 'demouser',
      mobile: '9999999999',
      password: hashedPassword,
      currentRole: 'Fresher',
      targetRole: 'Senior Developer',
      experience: 0,
      skills: [],
      education: '',
      profileCompletion: 20,
    });

    await demoUser.save();

    console.log('Demo user created');

    res.status(201).json({
      message: 'Demo user created successfully',
      credentials: {
        email: 'demo@elevateai.com',
        password: 'Demo@1234',
      },
    });
  } catch (error: any) {
    console.error('Demo user creation error:', error);
    res.status(500).json({ message: 'Failed to create demo user', error: error.message });
  }
};

export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;

    const user = await User.findById(userId).select('-password');

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to fetch profile', error: error.message });
  }
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;
    const {
      name,
      mobile,
      currentRole,
      targetRole,
      experience,
      skills,
      education,
      linkedin,
      github,
      socialLinks,
    } = req.body;

    const updatePayload: any = {
      name,
      mobile,
      currentRole,
      targetRole,
      experience,
      skills,
      education,
      linkedin,
      github,
    };

    if (Array.isArray(socialLinks)) {
      updatePayload.socialLinks = socialLinks
        .filter((link: any) => link && link.platform && link.url)
        .map((link: any) => ({
          platform: String(link.platform).toLowerCase().trim(),
          url: String(link.url).trim(),
          createdAt: link.createdAt ? new Date(link.createdAt) : new Date(),
        }));
    }

    const user = await User.findByIdAndUpdate(
      userId,
      updatePayload,
      { new: true, runValidators: true }
    );

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to update profile', error: error.message });
  }
};
