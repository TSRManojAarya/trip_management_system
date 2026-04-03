import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  category: { type: String, required: true },
  amount: { type: Number, required: true },
  description: { type: String },
  date: { type: Date, required: true }
});

const itinerarySchema = new mongoose.Schema({
  dayNumber: { type: Number, required: true },
  activityTitle: { type: String, required: true },
  location: { type: String, required: true },
  time: { type: String, required: true },
  notes: { type: String }
});

const tripSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tripName: { type: String, required: true },
  destination: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  travelers: { type: Number, default: 1 },
  budget: { type: Number, default: 0 },
  coverImage: { type: String, default: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1000&q=80' },
  itinerary: [itinerarySchema],
  expenses: [expenseSchema]
}, { timestamps: true });

export const Trip = mongoose.model('Trip', tripSchema);
