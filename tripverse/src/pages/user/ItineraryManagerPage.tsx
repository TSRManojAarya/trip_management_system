import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { CalendarDays, MapPin, ArrowRight, Clock } from 'lucide-react';

export default function ItineraryManagerPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const { data } = await axios.get('/api/trips');
        setTrips(data);
      } catch (error) {
        console.error('Error fetching trips', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading itineraries...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Itinerary Manager</h1>
        <p className="text-slate-600 mt-1">Select a trip to manage its daily schedule</p>
      </div>

      {trips.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-100">
          <div className="bg-sky-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <CalendarDays className="h-8 w-8 text-sky-500" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No trips to manage</h3>
          <p className="text-slate-600 mb-6">Create a trip first to start planning your itinerary.</p>
          <Link
            to="/plan"
            className="inline-block bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-full font-medium transition-colors shadow-sm"
          >
            Plan a Trip
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip, index) => {
            const itineraryItems = trip.itinerary?.length || 0;

            return (
              <motion.div
                key={trip._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{trip.tripName}</h3>
                    <div className="flex items-center gap-1 text-sky-600 text-sm font-medium mt-1">
                      <MapPin className="h-4 w-4" /> {trip.destination}
                    </div>
                  </div>
                  <div className="p-2 rounded-xl bg-sky-50">
                    <Clock className="h-6 w-6 text-sky-600" />
                  </div>
                </div>

                <div className="space-y-4 mb-6 flex-grow">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Planned Activities</span>
                    <span className="font-bold text-slate-900">{itineraryItems}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Trip Duration</span>
                    <span className="font-bold text-slate-900">
                      {Math.ceil((new Date(trip.endDate).getTime() - new Date(trip.startDate).getTime()) / (1000 * 60 * 60 * 24))} Days
                    </span>
                  </div>
                </div>

                <Link
                  to={`/trips/${trip._id}`}
                  className="flex items-center justify-center gap-2 w-full bg-slate-50 hover:bg-sky-50 text-sky-600 font-medium py-2.5 rounded-xl transition-colors"
                >
                  Manage Itinerary <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
