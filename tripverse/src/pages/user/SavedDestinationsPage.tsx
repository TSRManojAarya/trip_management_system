import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Star, Bookmark } from 'lucide-react';

export default function SavedDestinationsPage() {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedDestinations = async () => {
      try {
        const { data: userData } = await axios.get('/api/user/profile');
        const savedIds = userData.savedDestinations || [];
        
        if (savedIds.length > 0) {
          const { data: allDestinations } = await axios.get('/api/destinations');
          const saved = allDestinations.filter((d: any) => savedIds.includes(d._id));
          setDestinations(saved);
        } else {
          setDestinations([]);
        }
      } catch (error) {
        console.error('Error fetching destinations', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSavedDestinations();
  }, []);

  const removeSavedDestination = async (id: string) => {
    try {
      await axios.delete(`/api/user/saved-destinations/${id}`);
      setDestinations(destinations.filter(d => d._id !== id));
    } catch (error) {
      console.error('Error removing destination', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Saved Destinations</h1>
        <p className="text-slate-600 mt-1">Places you've bookmarked for future trips</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl h-64 animate-pulse shadow-sm border border-slate-100" />
          ))}
        </div>
      ) : destinations.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-100">
          <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bookmark className="h-8 w-8 text-orange-500" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No saved destinations</h3>
          <p className="text-slate-600 mb-6">Explore and bookmark places you'd love to visit!</p>
          <Link
            to="/explore"
            className="inline-block bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-full font-medium transition-colors shadow-sm"
          >
            Explore Destinations
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col group cursor-pointer"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={dest.images[0] || 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1000&q=80'}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    removeSavedDestination(dest._id);
                  }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-orange-500 hover:text-orange-600 shadow-sm transition-colors"
                >
                  <Bookmark className="h-5 w-5 fill-current" />
                </button>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{dest.name}</h3>
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-1 rounded-lg text-sm font-bold">
                    <Star className="h-4 w-4 fill-current" />
                    {dest.rating}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-slate-500 text-sm font-medium mb-4">
                  <MapPin className="h-4 w-4" /> {dest.country}
                </div>
                <p className="text-slate-600 text-sm line-clamp-2 mb-6 flex-grow">
                  {dest.description}
                </p>
                <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div className="text-sm">
                    <span className="text-slate-500">Pricing: </span>
                    <span className="font-bold text-slate-900">₹{dest.estimatedCost}</span>
                    <span className="text-slate-500"> / day</span>
                  </div>
                  <Link
                    to={`/plan?dest=${dest.name}`}
                    className="bg-sky-50 hover:bg-sky-100 text-sky-600 px-4 py-2 rounded-lg font-medium transition-colors text-sm"
                  >
                    Plan Trip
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
