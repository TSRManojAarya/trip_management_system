import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar, CreditCard } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-slate-900 text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80"
          alt="Travel Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 lg:pt-48 lg:pb-32">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          >
            Plan your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">adventure</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-300 mb-10"
          >
            Discover destinations, build itineraries, and track your budget all in one smart platform.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              to="/plan"
              className="bg-sky-600 hover:bg-sky-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2"
            >
              Start Planning <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/explore"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-semibold text-lg transition-all border border-white/20 flex items-center justify-center"
            >
              Explore Destinations
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Features Bar */}
      <div className="relative z-20 bg-white/5 backdrop-blur-lg border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <div className="bg-sky-500/20 p-4 rounded-full mb-4">
                <MapPin className="h-8 w-8 text-sky-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Itineraries</h3>
              <p className="text-slate-400 text-sm">Build day-by-day plans with interactive maps and timelines.</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="bg-emerald-500/20 p-4 rounded-full mb-4">
                <Calendar className="h-8 w-8 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Collaborative Planning</h3>
              <p className="text-slate-400 text-sm">Share trips and plan together with friends and family.</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center"
            >
              <div className="bg-orange-500/20 p-4 rounded-full mb-4">
                <CreditCard className="h-8 w-8 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Budget Tracking</h3>
              <p className="text-slate-400 text-sm">Keep your expenses in check with visual budget tools.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
