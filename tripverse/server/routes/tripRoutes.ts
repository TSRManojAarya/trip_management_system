import express from 'express';
import mongoose from 'mongoose';
import { Trip } from '../models/Trip';
import { protect, AuthRequest } from '../middleware/authMiddleware';

const router = express.Router();

// Get all trips for logged in user
router.get('/', protect, async (req: AuthRequest, res) => {
  try {
    const trips = await Trip.find({ userId: req.user.id }).sort({ startDate: 1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get single trip
router.get('/:id', protect, async (req: AuthRequest, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.user.id });
    if (trip) res.json(trip);
    else res.status(404).json({ message: 'Trip not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Create trip
router.post('/', protect, async (req: AuthRequest, res) => {
  try {
    const { startDate } = req.body;
    const today = new Date().setHours(0, 0, 0, 0);
    
    if (new Date(startDate).getTime() < today) {
      return res.status(400).json({ message: 'Start date cannot be in the past' });
    }

    const trip = await Trip.create({ ...req.body, userId: req.user.id });
    res.status(201).json(trip);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update trip
router.put('/:id', protect, async (req: AuthRequest, res) => {
  try {
    const trip = await Trip.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (trip) res.json(trip);
    else res.status(404).json({ message: 'Trip not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Delete trip
router.delete('/:id', protect, async (req: AuthRequest, res) => {
  try {
    const trip = await Trip.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (trip) res.json({ message: 'Trip removed' });
    else res.status(404).json({ message: 'Trip not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Add itinerary item
router.post('/:id/itinerary', protect, async (req: AuthRequest, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.user.id });
    if (trip) {
      trip.itinerary.push(req.body);
      await trip.save();
      res.status(201).json(trip);
    } else res.status(404).json({ message: 'Trip not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Add expense
router.post('/:id/expenses', protect, async (req: AuthRequest, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.user.id });
    if (trip) {
      trip.expenses.push(req.body);
      await trip.save();
      res.status(201).json(trip);
    } else res.status(404).json({ message: 'Trip not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Delete itinerary item
router.delete('/:id/itinerary/:itemId', protect, async (req: AuthRequest, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.user.id });
    if (trip) {
      trip.itinerary.pull({ _id: req.params.itemId });
      await trip.save();
      res.json(trip);
    } else res.status(404).json({ message: 'Trip not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Delete expense
router.delete('/:id/expenses/:expenseId', protect, async (req: AuthRequest, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.user.id });
    if (trip) {
      trip.expenses.pull({ _id: req.params.expenseId });
      await trip.save();
      res.json(trip);
    } else res.status(404).json({ message: 'Trip not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;
