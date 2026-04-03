import express from 'express';
import mongoose from 'mongoose';
import { User } from '../models/User';
import { Trip } from '../models/Trip';
import { mockDb } from '../mockDb';
import { protect, AuthRequest } from '../middleware/authMiddleware';

const router = express.Router();

// Get user dashboard stats
router.get('/dashboard', protect, async (req: AuthRequest, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const trips = await Trip.find({ userId: req.user.id });
      const user = await User.findById(req.user.id);
      const upcomingTrips = trips.filter(t => new Date(t.startDate) > new Date()).length;
      
      res.json({
        totalTrips: trips.length,
        upcomingTrips,
        savedDestinations: user?.savedDestinations?.length || 0,
        recentActivity: [
          { description: 'Logged in', date: new Date().toISOString() }
        ]
      });
    } else {
      const trips = mockDb.trips.filter(t => t.userId === req.user.id);
      const user = mockDb.users.find(u => u._id === req.user.id);
      const upcomingTrips = trips.filter(t => new Date(t.startDate) > new Date()).length;
      
      res.json({
        totalTrips: trips.length,
        upcomingTrips,
        savedDestinations: user?.savedDestinations?.length || 0,
        recentActivity: [
          { description: 'Logged in', date: new Date().toISOString() },
          { description: 'Viewed Paris destination', date: new Date(Date.now() - 86400000).toISOString() }
        ]
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get user profile
router.get('/profile', protect, async (req: AuthRequest, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(req.user.id).select('-password');
      res.json(user);
    } else {
      const user = mockDb.users.find(u => u._id === req.user.id);
      if (user) {
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update user profile
router.put('/profile', protect, async (req: AuthRequest, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const user = await User.findByIdAndUpdate(
        req.user.id,
        { name: req.body.name, email: req.body.email },
        { new: true }
      ).select('-password');
      res.json(user);
    } else {
      const index = mockDb.users.findIndex(u => u._id === req.user.id);
      if (index !== -1) {
        mockDb.users[index] = { ...mockDb.users[index], name: req.body.name, email: req.body.email };
        const { password, ...userWithoutPassword } = mockDb.users[index];
        res.json(userWithoutPassword);
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Save a destination
router.post('/saved-destinations/:id', protect, async (req: AuthRequest, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(req.user.id);
      if (user) {
        if (!user.savedDestinations) user.savedDestinations = [];
        if (!user.savedDestinations.includes(req.params.id)) {
          user.savedDestinations.push(req.params.id);
          await user.save();
        }
        res.json(user.savedDestinations);
      } else res.status(404).json({ message: 'User not found' });
    } else {
      const user = mockDb.users.find(u => u._id === req.user.id);
      if (user) {
        if (!user.savedDestinations) user.savedDestinations = [];
        if (!user.savedDestinations.includes(req.params.id)) {
          user.savedDestinations.push(req.params.id);
        }
        res.json(user.savedDestinations);
      } else res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Remove a saved destination
router.delete('/saved-destinations/:id', protect, async (req: AuthRequest, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(req.user.id);
      if (user) {
        if (!user.savedDestinations) user.savedDestinations = [];
        user.savedDestinations = user.savedDestinations.filter((id: any) => id.toString() !== req.params.id);
        await user.save();
        res.json(user.savedDestinations);
      } else res.status(404).json({ message: 'User not found' });
    } else {
      const user = mockDb.users.find(u => u._id === req.user.id);
      if (user) {
        if (!user.savedDestinations) user.savedDestinations = [];
        user.savedDestinations = user.savedDestinations.filter((id: any) => id !== req.params.id);
        res.json(user.savedDestinations);
      } else res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;
