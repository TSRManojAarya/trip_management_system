import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import axios from 'axios';
import { Search, Filter, Eye, Trash2, Calendar, MapPin, User, IndianRupee } from 'lucide-react';

import { Link, useNavigate } from 'react-router-dom';

export default function AdminTripsPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const { data } = await axios.get('/api/admin/trips');
      setTrips(data);
    } catch (error) {
      console.error('Error fetching trips', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTrips = trips.filter(trip => {
    const tripName = trip.tripName || trip.title || '';
    const destName = typeof trip.destination === 'string' ? trip.destination : (trip.destination?.name || '');
    const userName = trip.user?.name || '';
    
    return tripName.toLowerCase().includes(searchTerm.toLowerCase()) || 
           destName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           userName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleDeleteTrip = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      try {
        await axios.delete(`/api/admin/trips/${id}`);
        setTrips(trips.filter(t => t._id !== id));
      } catch (error) {
        console.error('Error deleting trip', error);
        alert('Failed to delete trip');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search trips by name, destination, or owner..."
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors w-full sm:w-auto">
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      {/* Trips Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                <th className="px-6 py-4 font-medium">Trip Details</th>
                <th className="px-6 py-4 font-medium">Owner</th>
                <th className="px-6 py-4 font-medium">Dates</th>
                <th className="px-6 py-4 font-medium">Budget</th>
                <th className="px-6 py-4 font-medium">Created</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">Loading trips...</td>
                </tr>
              ) : filteredTrips.map((trip) => (
                <tr key={trip._id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-bold text-slate-900">{trip.tripName || trip.title || 'Untitled Trip'}</p>
                      <div className="flex items-center text-slate-500 text-xs mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {typeof trip.destination === 'string' ? trip.destination : (trip.destination?.name || 'Unknown Destination')}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-slate-700">
                      <User className="h-4 w-4 mr-2 text-slate-400" />
                      {trip.user?.name || 'Unknown User'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-slate-600">
                      <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                      <span className="text-xs">{new Date(trip.startDate).toLocaleDateString()} to {new Date(trip.endDate).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md w-fit">
                      <IndianRupee className="h-3.5 w-3.5 mr-0.5" />
                      {trip.budget?.toLocaleString() || 0}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-xs">{new Date(trip.createdAt || Date.now()).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => navigate(`/trips/${trip._id}`)}
                        className="p-1.5 text-slate-400 hover:text-sky-600 rounded-md hover:bg-sky-50 transition-colors" 
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteTrip(trip._id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors" 
                        title="Delete Trip"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && filteredTrips.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              No trips found matching your search.
            </div>
          )}
        </div>
        
        {/* Pagination Placeholder */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-sm text-slate-500">Showing <span className="font-medium text-slate-900">{filteredTrips.length > 0 ? 1 : 0}</span> to <span className="font-medium text-slate-900">{filteredTrips.length}</span> of <span className="font-medium text-slate-900">{trips.length}</span> results</p>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-slate-200 rounded-md text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 border border-slate-200 rounded-md text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
