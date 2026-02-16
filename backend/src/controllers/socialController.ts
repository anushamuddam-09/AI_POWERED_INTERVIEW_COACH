import { Request, Response } from 'express';
import { User } from '../models/User';
import { AuthRequest } from '../middleware/authMiddleware';

// Add social link
export const addSocialLink = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { platform, url } = req.body;

    // Validate input
    if (!platform || !url) {
      res.status(400).json({ error: 'Platform and URL are required' });
      return;
    }

    // List of supported platforms
    const supportedPlatforms = [
      'github',
      'linkedin',
      'twitter',
      'portfolio',
      'leetcode',
      'hackerrank',
      'codechef',
      'codeforces',
      'medium',
      'youtube',
      'instagram',
      'facebook',
    ];

    if (!supportedPlatforms.includes(platform.toLowerCase())) {
      res.status(400).json({ error: `Unsupported platform. Supported: ${supportedPlatforms.join(', ')}` });
      return;
    }

    // Validate URL format
    const urlRegex =
      /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    if (!urlRegex.test(url)) {
      res.status(400).json({ error: 'Invalid URL format' });
      return;
    }

    // Get user
    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    // Check if platform already exists
    if (user.socialLinks && user.socialLinks.length > 0) {
      const existingLink = user.socialLinks.find(
        (link) => link.platform.toLowerCase() === platform.toLowerCase()
      );
      if (existingLink) {
        res.status(400).json({ error: `${platform} account already linked` });
        return;
      }
    }

    // Add new social link
    if (!user.socialLinks) {
      user.socialLinks = [];
    }

    user.socialLinks.push({
      platform: platform.toLowerCase(),
      url,
      createdAt: new Date(),
    } as any);

    await user.save();

    res.status(201).json({
      message: 'Social link added successfully',
      socialLinks: user.socialLinks,
    });
  } catch (error) {
    console.error('Error adding social link:', error);
    res.status(500).json({ error: 'Failed to add social link' });
  }
};

// Get all social links for user
export const getSocialLinks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const user = await User.findById(userId).select('socialLinks');
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.status(200).json({
      socialLinks: user.socialLinks || [],
    });
  } catch (error) {
    console.error('Error getting social links:', error);
    res.status(500).json({ error: 'Failed to get social links' });
  }
};

// Update social link
export const updateSocialLink = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { platform } = req.params;
    const { url } = req.body;

    if (!url) {
      res.status(400).json({ error: 'URL is required' });
      return;
    }

    // Validate URL format
    const urlRegex =
      /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    if (!urlRegex.test(url)) {
      res.status(400).json({ error: 'Invalid URL format' });
      return;
    }

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    if (!user.socialLinks || user.socialLinks.length === 0) {
      res.status(404).json({ error: 'No social links found' });
      return;
    }

    // Find and update the social link
    const linkIndex = user.socialLinks.findIndex(
      (link) => link.platform.toLowerCase() === platform.toLowerCase()
    );

    if (linkIndex === -1) {
      res.status(404).json({ error: `${platform} not found in social links` });
      return;
    }

    user.socialLinks[linkIndex].url = url;
    await user.save();

    res.status(200).json({
      message: 'Social link updated successfully',
      socialLinks: user.socialLinks,
    });
  } catch (error) {
    console.error('Error updating social link:', error);
    res.status(500).json({ error: 'Failed to update social link' });
  }
};

// Delete social link
export const deleteSocialLink = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { platform } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    if (!user.socialLinks || user.socialLinks.length === 0) {
      res.status(404).json({ error: 'No social links found' });
      return;
    }

    // Find and remove the social link
    const initialLength = user.socialLinks.length;
    user.socialLinks = user.socialLinks.filter(
      (link) => link.platform.toLowerCase() !== platform.toLowerCase()
    );

    if (user.socialLinks.length === initialLength) {
      res.status(404).json({ error: `${platform} not found in social links` });
      return;
    }

    await user.save();

    res.status(200).json({
      message: 'Social link deleted successfully',
      socialLinks: user.socialLinks,
    });
  } catch (error) {
    console.error('Error deleting social link:', error);
    res.status(500).json({ error: 'Failed to delete social link' });
  }
};

// Get user's public profile with social links (for public viewing)
export const getPublicProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;

    const user = (await User.findById(userId).select('name email avatar socialLinks bio')) as any;
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.status(200).json({
      profile: {
        name: user.name,
        email: user.email,
        avatar: user.avatar || null,
        bio: user.bio || 'No bio provided',
        socialLinks: user.socialLinks || [],
      },
    });
  } catch (error) {
    console.error('Error getting public profile:', error);
    res.status(500).json({ error: 'Failed to get public profile' });
  }
};
