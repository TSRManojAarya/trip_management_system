import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  platformName: { type: String, default: 'TripVerse' },
  supportEmail: { type: String, default: 'support@tripverse.com' },
  defaultCurrency: { type: String, default: 'INR' },
  maxTripsPerUser: { type: Number, default: 50 },
  enableRegistration: { type: Boolean, default: true },
  requireEmailVerification: { type: Boolean, default: false },
  googleMapsApiKey: { type: String, default: '' },
  weatherApiKey: { type: String, default: '' }
}, { timestamps: true });

export const Settings = mongoose.model('Settings', settingsSchema);
