import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Plus, MapPin, Calendar, Users, Wallet } from 'lucide-react';
import { format } from 'date-fns';

export default function DashboardPage() {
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Dashboard</h1>
          <p className="text-slate-600 mt-1">Manage your upcoming adventures</p>
        </div>
        <Link
          to="/plan"
          className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 rounded-full font-medium transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus className="h-5 w-5" /> New Trip
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl h-64 animate-pulse shadow-sm border border-slate-100" />
          ))}
        </div>
      ) : trips.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-100">
          <div className="bg-sky-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="h-8 w-8 text-sky-500" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No trips planned yet</h3>
          <p className="text-slate-600 mb-6">It's time to start planning your next great adventure!</p>
          <Link
            to="/plan"
            className="inline-block bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-full font-medium transition-colors shadow-sm"
          >
            Create Your First Trip
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip, index) => (
            <motion.div
              key={trip._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={trip.coverImage || 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1000&q=80'}
                  alt={trip.tripName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-slate-800 shadow-sm">
                  {trip.itinerary?.length || 0} Days Planned
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{trip.tripName}</h3>
                <div className="flex items-center gap-1 text-sky-600 text-sm font-medium mb-4">
                  <MapPin className="h-4 w-4" /> {trip.destination}
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    <span>{format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <Users className="h-4 w-4 text-slate-400" />
                    <span>{trip.travelers} Travelers</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <Wallet className="h-4 w-4 text-slate-400" />
                    <span>₹{trip.budget} Budget</span>
                  </div>
                </div>
                
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <Link
                    to={`/trips/${trip._id}`}
                    className="block w-full text-center bg-slate-50 hover:bg-sky-50 text-sky-600 font-medium py-2.5 rounded-xl transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
