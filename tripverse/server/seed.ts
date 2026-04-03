import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from './models/User';
import { Destination } from './models/Destination';
import { Trip } from './models/Trip';
import { Settings } from './models/Settings';
import { mockDb } from './mockDb';

dotenv.config();

const seedDatabase = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    if (!MONGODB_URI) {
      console.error('MONGODB_URI not found in environment variables');
      process.exit(1);
    }

    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Destination.deleteMany({});
    await Trip.deleteMany({});
    await Settings.deleteMany({});
    console.log('Database cleared');

    // Strip _id from mock data to let MongoDB generate valid ObjectIds
    const usersToSeed = mockDb.users.map(({ _id, ...rest }: any) => rest);
    const destinationsToSeed = mockDb.destinations.map(({ _id, ...rest }: any) => rest);

    // Insert Users
    const users = await User.insertMany(usersToSeed);
    console.log(`${users.length} users seeded`);

    // Insert Destinations
    const destinations = await Destination.insertMany(destinationsToSeed);
    console.log(`${destinations.length} destinations seeded`);

    // Potentially insert trips if any mock trips were added
    if (mockDb.trips && mockDb.trips.length > 0) {
      const trips = await Trip.insertMany(mockDb.trips);
      console.log(`${trips.length} trips seeded`);
    }

    // Insert Default Settings
    await Settings.create({
      platformName: 'TripVerse',
      supportEmail: 'support@tripverse.com',
      defaultCurrency: 'INR',
      maxTripsPerUser: 50,
      enableRegistration: true,
      requireEmailVerification: false,
      googleMapsApiKey: 'AIzaSyB**********************',
      weatherApiKey: '8f9a**********************'
    });
    console.log('Default settings seeded');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
