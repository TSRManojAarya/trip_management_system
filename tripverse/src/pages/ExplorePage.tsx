import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import axios from 'axios';
import { Search, MapPin, Star, Filter, IndianRupee, X, Info, Camera, Bookmark } from 'lucide-react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ExplorePage() {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [savedDestinations, setSavedDestinations] = useState<string[]>([]);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const selectedDestId = searchParams.get('dest');

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const { data } = await axios.get('/api/destinations');
        setDestinations(data);
        if (user) {
          const { data: userData } = await axios.get('/api/user/profile');
          setSavedDestinations(userData.savedDestinations || []);
        }
      } catch (error) {
        console.error('Error fetching destinations', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, [user]);

  const toggleSave = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!user) {
      alert('Please log in to save destinations');
      return;
    }
    try {
      if (savedDestinations.includes(id)) {
        await axios.delete(`/api/user/saved-destinations/${id}`);
        setSavedDestinations(savedDestinations.filter(d => d !== id));
      } else {
        await axios.post(`/api/user/saved-destinations/${id}`);
        setSavedDestinations([...savedDestinations, id]);
      }
    } catch (error) {
      console.error('Error toggling save', error);
    }
  };

  const filteredDestinations = destinations.filter(dest => 
    dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dest.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedDestination = destinations.find(d => d._id === selectedDestId);

  const closeDetails = () => {
    navigate('/explore');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-slate-50 min-h-screen pb-20"
    >
      {/* Header */}
      <div className="bg-slate-900 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Explore Destinations</h1>
        <p className="text-slate-300 max-w-2xl mx-auto mb-8">Find the perfect spot for your next adventure. Browse through our curated list of top destinations around the world.</p>
        
        <div className="max-w-2xl mx-auto relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/20 transition-all"
            placeholder="Search by city or country..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="absolute inset-y-2 right-2 bg-sky-600 hover:bg-sky-500 text-white px-6 rounded-full font-medium transition-colors">
            Search
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900">
            {searchTerm ? `Search Results (${filteredDestinations.length})` : 'All Destinations'}
          </h2>
          <button className="flex items-center gap-2 text-slate-600 hover:text-sky-600 font-medium bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm transition-colors">
            <Filter className="h-4 w-4" /> Filters
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-80 animate-pulse shadow-sm border border-slate-100" />
            ))}
          </div>
        ) : filteredDestinations.length === 0 ? (
          <div className="text-center py-20">
            <MapPin className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No destinations found</h3>
            <p className="text-slate-500">Try adjusting your search terms.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredDestinations.map((dest, index) => (
              <motion.div
                key={dest._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col cursor-pointer"
                onClick={() => navigate(`/explore?dest=${dest._id}`)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={dest.images[0]}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button 
                      onClick={(e) => toggleSave(e, dest._id)}
                      className="bg-white/90 backdrop-blur-sm p-2 rounded-full text-slate-800 hover:bg-white transition-colors"
                    >
                      <Bookmark className={`h-4 w-4 ${savedDestinations.includes(dest._id) ? 'fill-sky-500 text-sky-500' : ''}`} />
                    </button>
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold text-slate-800">
                      <Star className="h-4 w-4 text-orange-400 fill-orange-400" />
                      {dest.rating}
                    </div>
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center gap-1 text-sky-600 text-sm font-medium mb-2">
                    <MapPin className="h-4 w-4" /> {dest.country}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{dest.name}</h3>
                  <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-grow">{dest.description}</p>
                  
                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                    <div className="text-sm font-bold text-slate-900 flex items-center">
                      <span className="text-slate-500 font-normal mr-2">Pricing:</span>
                      <IndianRupee className="h-4 w-4 mr-0.5" />
                      {dest.estimatedCost?.toLocaleString() || 0}
                    </div>
                    <Link
                      to={`/plan?dest=${dest.name}`}
                      onClick={(e) => e.stopPropagation()}
                      className="bg-slate-900 hover:bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Plan Trip Here
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Destination Details Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col"
            >
              <div className="relative h-64 sm:h-80 shrink-0">
                <img
                  src={selectedDestination.images[0]}
                  alt={selectedDestination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <button
                  onClick={closeDetails}
                  className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 text-sky-300 text-sm font-medium mb-2">
                    <MapPin className="h-4 w-4" /> {selectedDestination.country}
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">{selectedDestination.name}</h2>
                  <div className="flex flex-wrap items-center gap-4 text-white/90">
                    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-medium">
                      <Star className="h-4 w-4 text-orange-400 fill-orange-400" />
                      {selectedDestination.rating} Rating
                    </div>
                    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-medium">
                      <span className="text-white/80 font-normal mr-1">Pricing:</span>
                      <IndianRupee className="h-4 w-4" />
                      {selectedDestination.estimatedCost?.toLocaleString() || 0}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6 sm:p-8 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-6">
                    <section>
                      <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                        <Info className="h-5 w-5 text-sky-600" />
                        About {selectedDestination.name}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {selectedDestination.description}
                      </p>
                    </section>
                    
                    {selectedDestination.popularAttractions && selectedDestination.popularAttractions.length > 0 && (
                      <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                          <Camera className="h-5 w-5 text-sky-600" />
                          Popular Attractions
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedDestination.popularAttractions.map((attraction: string, idx: number) => (
                            <li key={idx} className="flex items-center gap-2 text-slate-700 bg-slate-50 px-4 py-2 rounded-lg border border-slate-100">
                              <div className="h-2 w-2 rounded-full bg-sky-500" />
                              {attraction}
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                      <h4 className="font-bold text-slate-900 mb-4">Trip Summary</h4>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-slate-500 mb-1">Pricing</p>
                          <p className="text-2xl font-bold text-slate-900 flex items-center">
                            <IndianRupee className="h-5 w-5 mr-1" />
                            {selectedDestination.estimatedCost?.toLocaleString() || 0}
                          </p>
                        </div>
                        <Link
                          to={`/plan?dest=${selectedDestination.name}`}
                          className="block w-full text-center bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-lg font-medium transition-colors shadow-sm"
                        >
                          Plan Trip Here
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
