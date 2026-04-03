import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from '../models/User';
import { Trip } from '../models/Trip';
import { Destination } from '../models/Destination';
import { Settings } from '../models/Settings';
import { protect, AuthRequest } from '../middleware/authMiddleware';

const router = express.Router();

// Admin middleware
const admin = (req: AuthRequest, res: express.Response, next: express.NextFunction) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as an admin' });
  }
};

// Get stats
router.get('/stats', protect, admin, async (req, res) => {
  try {
    const usersCount = await User.countDocuments();
    const tripsCount = await Trip.countDocuments();
    const destinationsCount = await Destination.countDocuments();
    res.json({ users: usersCount, trips: tripsCount, destinations: destinationsCount });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get all users
router.get('/users', protect, admin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Create user
router.post('/users', protect, admin, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashedPassword, role });
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update user status
router.put('/users/:id/status', protect, admin, async (req, res) => {
  try {
    const { status } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update user details
router.put('/users/:id', protect, admin, async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const user = await User.findById(req.params.id);
    if (user) {
      user.name = name || user.name;
      user.email = email || user.email;
      user.role = role || user.role;
      await user.save();
      res.json({ message: 'User updated successfully' });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Delete user
router.delete('/users/:id', protect, admin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get all trips
router.get('/trips', protect, admin, async (req, res) => {
  try {
    const trips = await Trip.find({}).populate('userId', 'name email');
    // Map userId to user for frontend compatibility
    const mappedTrips = trips.map(t => {
      const tripObj = t.toObject();
      return {
        ...tripObj,
        user: tripObj.userId
      };
    });
    res.json(mappedTrips);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Delete trip
router.delete('/trips/:id', protect, admin, async (req, res) => {
  try {
    await Trip.findByIdAndDelete(req.params.id);
    res.json({ message: 'Trip removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get all destinations
router.get('/destinations', protect, admin, async (req, res) => {
  try {
    const destinations = await Destination.find({});
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Create destination
router.post('/destinations', protect, admin, async (req, res) => {
  try {
    const destination = await Destination.create(req.body);
    res.status(201).json(destination);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update destination
router.put('/destinations/:id', protect, admin, async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (destination) res.json(destination);
    else res.status(404).json({ message: 'Destination not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Delete destination
router.delete('/destinations/:id', protect, admin, async (req, res) => {
  try {
    await Destination.findByIdAndDelete(req.params.id);
    res.json({ message: 'Destination removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get analytics
router.get('/analytics', protect, admin, async (req, res) => {
  try {
    // 1. Trips by Region (Mocked logic based on database content or just smarter stats)
    // In a real app, destination model would have a region field. 
    // For now, let's group by country from Destination model if possible, 
    // or just return some smarter dynamic data based on current DB.
    const destinations = await Destination.find({});
    const countriesCount = destinations.reduce((acc: any, dest: any) => {
      acc[dest.country] = (acc[dest.country] || 0) + 1;
      return acc;
    }, {});

    const tripsByRegion = Object.keys(countriesCount).map(country => ({
      name: country,
      value: countriesCount[country]
    }));

    // 2. User Growth (Group by month from createdAt)
    const userGrowth = await User.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          users: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const formattedUserGrowth = userGrowth.map(item => ({
      month: monthNames[item._id - 1],
      users: item.users
    }));

    // 3. Trip Trends (Group by month from createdAt)
    const tripTrends = await Trip.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          trips: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const formattedTripTrends = tripTrends.map(item => ({
      name: monthNames[item._id - 1],
      trips: item.trips
    }));

    // 4. Trip Budget Distribution
    const budgetDist = await Trip.aggregate([
      {
        $facet: {
          "0-50k": [{ $match: { budget: { $lt: 50000 } } }, { $count: "count" }],
          "50k-100k": [{ $match: { budget: { $gte: 50000, $lt: 100000 } } }, { $count: "count" }],
          "100k-200k": [{ $match: { budget: { $gte: 100000, $lt: 200000 } } }, { $count: "count" }],
          "200k+": [{ $match: { budget: { $gte: 200000 } } }, { $count: "count" }]
        }
      }
    ]);

    const formattedBudgetDistribution = [
      { range: '0 - ₹50k', count: budgetDist[0]["0-50k"][0]?.count || 0 },
      { range: '₹50k - ₹100k', count: budgetDist[0]["50k-100k"][0]?.count || 0 },
      { range: '₹100k - ₹200k', count: budgetDist[0]["100k-200k"][0]?.count || 0 },
      { range: '₹200k+', count: budgetDist[0]["200k+"][0]?.count || 0 }
    ];

    // 5. Recent Activity
    const recentUsers = await User.find({}).sort({ createdAt: -1 }).limit(5);
    const recentTrips = await Trip.find({}).populate('userId', 'name email').sort({ createdAt: -1 }).limit(5);
    const recentDestinations = await Destination.find({}).sort({ createdAt: -1 }).limit(5);

    const activities: any[] = [];
    
    recentUsers.forEach(u => {
      activities.push({
        action: 'New User Registration',
        user: u.email,
        details: 'Registered via Platform',
        time: u.createdAt,
        timestamp: new Date(u.createdAt).getTime()
      });
    });

    recentTrips.forEach((t: any) => {
      activities.push({
        action: 'Trip Created',
        user: t.userId?.email || 'Unknown',
        details: `Created trip to "${t.destination}"`,
        time: t.createdAt,
        timestamp: new Date(t.createdAt).getTime()
      });
    });

    recentDestinations.forEach(d => {
      activities.push({
        action: 'Destination Added',
        user: 'Admin',
        details: `Added "${d.name}, ${d.country}"`,
        time: d.createdAt,
        timestamp: new Date(d.createdAt).getTime()
      });
    });

    // Sort all activities by timestamp descending
    const sortedActivities = activities
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 10);

    res.json({
      tripsByRegion: tripsByRegion.length > 0 ? tripsByRegion : [
        { name: 'Europe', value: 444 },
        { name: 'Asia', value: 300 }
      ],
      userGrowth: formattedUserGrowth.length > 0 ? formattedUserGrowth : [
        { month: 'Jan', users: 1200 },
        { month: 'Feb', users: 1900 }
      ],
      tripTrends: formattedTripTrends.length > 0 ? formattedTripTrends : [
        { name: 'Jan', trips: 40 },
        { name: 'Feb', trips: 30 }
      ],
      budgetDistribution: formattedBudgetDistribution,
      recentActivity: sortedActivities
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get announcements
router.get('/announcements', protect, admin, async (req, res) => {
  res.json([]);
});

// Create announcement
router.post('/announcements', protect, admin, async (req, res) => {
  res.status(201).json({ message: 'Announcements not implemented in DB yet' });
});

// Delete announcement
router.delete('/announcements/:id', protect, admin, async (req, res) => {
  res.json({ message: 'Announcement removed (stub)' });
});

// Get settings
router.get('/settings', protect, admin, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      // Return default values if no settings found
      settings = new Settings();
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update settings
router.put('/settings', protect, admin, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (settings) {
      Object.assign(settings, req.body);
      await settings.save();
    } else {
      settings = await Settings.create(req.body);
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Change password
router.post('/change-password', protect, admin, async (req: AuthRequest, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'Admin user not found' });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect current password' });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;
