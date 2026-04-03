import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
  description: { type: String, required: true },
  images: [{ type: String }],
  popularAttractions: [{ type: String }],
  rating: { type: Number, default: 4.5 },
  estimatedCost: { type: Number, default: 0 },
  coordinates: {
    lat: { type: Number },
    lng: { type: Number }
  }
}, { timestamps: true });

export const Destination = mongoose.model('Destination', destinationSchema);
