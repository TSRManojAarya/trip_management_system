import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Star, MapPin, IndianRupee } from 'lucide-react';

export default function LandingPage() {
  const [destinations, setDestinations] = useState<any[]>([]);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const { data } = await axios.get('/api/destinations');
        setDestinations(data.slice(0, 3)); // Show top 3
      } catch (error) {
        console.error('Error fetching destinations', error);
      }
    };
    fetchDestinations();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-slate-50"
    >
      <HeroSection />
      
      {/* Popular Destinations */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Popular Destinations</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Discover the most loved places by our community. Where will your next adventure take you?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dest.images[0]}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold text-slate-800">
                  <Star className="h-4 w-4 text-orange-400 fill-orange-400" />
                  {dest.rating}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 text-sky-600 text-sm font-medium mb-2">
                  <MapPin className="h-4 w-4" /> {dest.country}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{dest.name}</h3>
                <div className="flex items-center gap-1 text-slate-900 font-bold text-sm mb-2">
                  <span className="text-slate-500 font-normal mr-1">Pricing:</span>
                  <IndianRupee className="h-4 w-4" /> {dest.estimatedCost?.toLocaleString() || 0}
                </div>
                <p className="text-slate-600 text-sm line-clamp-2 mb-4">{dest.description}</p>
                <Link
                  to={`/explore?dest=${dest._id}`}
                  className="text-sky-600 font-semibold hover:text-sky-700 flex items-center gap-1"
                >
                  Explore <span className="text-lg">&rarr;</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link
            to="/explore"
            className="inline-block border-2 border-slate-200 hover:border-sky-600 text-slate-700 hover:text-sky-600 px-8 py-3 rounded-full font-semibold transition-colors"
          >
            View All Destinations
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
