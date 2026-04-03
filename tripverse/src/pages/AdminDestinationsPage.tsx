import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import axios from 'axios';
import { Search, Plus, Edit, Trash2, MapPin, Star, IndianRupee } from 'lucide-react';

export default function AdminDestinationsPage() {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDestination, setEditingDestination] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    description: '',
    estimatedCost: 0,
    rating: 4.5,
    images: [''],
    popularAttractions: ['']
  });

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const { data } = await axios.get('/api/admin/destinations');
      setDestinations(data);
    } catch (error) {
      console.error('Error fetching destinations', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (dest: any = null) => {
    if (dest) {
      setEditingDestination(dest);
      setFormData({
        name: dest.name,
        country: dest.country,
        description: dest.description || '',
        estimatedCost: dest.estimatedCost || 0,
        rating: dest.rating || 4.5,
        images: dest.images || [''],
        popularAttractions: dest.popularAttractions || ['']
      });
    } else {
      setEditingDestination(null);
      setFormData({
        name: '',
        country: '',
        description: '',
        estimatedCost: 0,
        rating: 4.5,
        images: [''],
        popularAttractions: ['']
      });
    }
    setIsModalOpen(true);
  };

  const handleSaveDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        images: formData.images.filter(img => img.trim() !== ''),
        popularAttractions: formData.popularAttractions.filter(att => att.trim() !== '')
      };

      if (editingDestination) {
        await axios.put(`/api/admin/destinations/${editingDestination._id}`, payload);
      } else {
        await axios.post('/api/admin/destinations', payload);
      }
      setIsModalOpen(false);
      fetchDestinations();
    } catch (error) {
      console.error('Error saving destination', error);
      alert('Failed to save destination');
    }
  };

  const handleDeleteDestination = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this destination?')) {
      try {
        await axios.delete(`/api/admin/destinations/${id}`);
        setDestinations(destinations.filter(d => d._id !== id));
      } catch (error) {
        console.error('Error deleting destination', error);
        alert('Failed to delete destination');
      }
    }
  };

  const filteredDestinations = destinations.filter(dest => 
    dest.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    dest.country?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            placeholder="Search destinations..."
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors w-full sm:w-auto shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Add Destination
        </button>
      </div>

      {/* Destinations Grid */}
      {loading ? (
        <div className="py-12 text-center text-slate-500">Loading destinations...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDestinations.map((dest) => (
            <motion.div
              key={dest._id}
              whileHover={{ y: -4 }}
              className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden group"
            >
              <div className="relative h-48">
                <img src={dest.images?.[0] || 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=300'} alt={dest.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleOpenModal(dest)}
                      className="p-2 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/40 transition-colors" 
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteDestination(dest._id)}
                      className="p-2 bg-red-500/80 backdrop-blur-sm text-white rounded-lg hover:bg-red-600 transition-colors" 
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{dest.name}</h3>
                    <div className="flex items-center text-slate-500 text-sm mt-1">
                      <MapPin className="h-3.5 w-3.5 mr-1" />
                      {dest.country}
                    </div>
                  </div>
                  <div className="flex items-center bg-amber-50 px-2 py-1 rounded-md">
                    <Star className="h-3.5 w-3.5 text-amber-500 mr-1 fill-amber-500" />
                    <span className="text-sm font-medium text-amber-700">{dest.rating || 0}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-sm text-slate-500">Estimated Cost</span>
                  <span className="font-semibold text-slate-900 flex items-center">
                    <IndianRupee className="h-3.5 w-3.5 mr-0.5" />
                    {dest.estimatedCost?.toLocaleString() || 0}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {!loading && filteredDestinations.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-12 text-center">
          <MapPin className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-1">No destinations found</h3>
          <p className="text-slate-500">Try adjusting your search terms or add a new destination.</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden"
          >
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold">{editingDestination ? 'Edit Destination' : 'Add New Destination'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors text-2xl">&times;</button>
            </div>
            <form onSubmit={handleSaveDestination} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 outline-none"
                    value={formData.country}
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea
                  required
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 outline-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Estimated Cost (₹)</label>
                  <input
                    type="number"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 outline-none"
                    value={formData.estimatedCost}
                    onChange={(e) => setFormData({...formData, estimatedCost: parseInt(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 outline-none"
                    value={formData.rating}
                    onChange={(e) => setFormData({...formData, rating: parseFloat(e.target.value)})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 outline-none"
                  value={formData.images[0]}
                  onChange={(e) => setFormData({...formData, images: [e.target.value]})}
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-sky-600 text-white font-medium rounded-lg hover:bg-sky-700 transition-colors shadow-lg shadow-sky-600/20"
                >
                  {editingDestination ? 'Save Changes' : 'Create Destination'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
