import express from 'express';
import mongoose from 'mongoose';
import { Destination } from '../models/Destination';

const router = express.Router();

// Get all destinations
router.get('/', async (req, res) => {
  try {
    const destinations = await Destination.find({});
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get single destination
router.get('/:id', async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (destination) res.json(destination);
    else res.status(404).json({ message: 'Destination not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;
