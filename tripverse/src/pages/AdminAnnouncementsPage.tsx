import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import axios from 'axios';
import { Send, Bell, Trash2, Edit, AlertCircle, CheckCircle, Info } from 'lucide-react';

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', message: '', type: 'info' });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const { data } = await axios.get('/api/admin/announcements');
      setAnnouncements(data);
    } catch (error) {
      console.error('Error fetching announcements', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnouncement.title || !newAnnouncement.message) return;
    
    try {
      const { data } = await axios.post('/api/admin/announcements', newAnnouncement);
      setAnnouncements([data, ...announcements]);
      setNewAnnouncement({ title: '', message: '', type: 'info' });
    } catch (error) {
      console.error('Error creating announcement', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      try {
        await axios.delete(`/api/admin/announcements/${id}`);
        setAnnouncements(announcements.filter(a => a._id !== id));
      } catch (error) {
        console.error('Error deleting announcement', error);
        alert('Failed to delete announcement');
      }
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertCircle className="h-5 w-5 text-amber-500" />;
      case 'success': return <CheckCircle className="h-5 w-5 text-emerald-500" />;
      default: return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-amber-50 border-amber-100';
      case 'success': return 'bg-emerald-50 border-emerald-100';
      default: return 'bg-blue-50 border-blue-100';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
      {/* Create Announcement Form */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 sticky top-6">
          <div className="flex items-center gap-2 mb-6">
            <Bell className="h-5 w-5 text-sky-600" />
            <h3 className="text-lg font-bold text-slate-800">New Announcement</h3>
          </div>
          
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                placeholder="Announcement title"
                value={newAnnouncement.title}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
              <select
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                value={newAnnouncement.type}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, type: e.target.value})}
              >
                <option value="info">Informational</option>
                <option value="success">Success / Feature</option>
                <option value="warning">Warning / Maintenance</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
              <textarea
                required
                rows={4}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm resize-none"
                placeholder="Write your announcement message here..."
                value={newAnnouncement.message}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, message: e.target.value})}
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors"
            >
              <Send className="h-4 w-4" />
              Publish Announcement
            </button>
          </form>
        </div>
      </div>

      {/* Announcements List */}
      <div className="lg:col-span-2 space-y-4">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Announcements</h3>
        
        {loading ? (
          <div className="py-12 text-center text-slate-500">Loading announcements...</div>
        ) : announcements.map((announcement) => (
          <motion.div
            key={announcement._id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-5 rounded-xl border ${getBgColor(announcement.type)} relative group`}
          >
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="mt-0.5">{getIcon(announcement.type)}</div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900">{announcement.title}</h4>
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${
                      announcement.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {announcement.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 mt-1">{announcement.message}</p>
                  <p className="text-xs text-slate-500 mt-3 font-medium">{new Date(announcement.date).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => alert('Edit functionality coming soon!')}
                  className="p-1.5 text-slate-400 hover:text-sky-600 rounded-md hover:bg-white transition-colors" 
                  title="Edit"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => handleDelete(announcement._id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-white transition-colors" 
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {!loading && announcements.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-12 text-center">
            <Bell className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-1">No announcements</h3>
            <p className="text-slate-500">Create your first announcement using the form.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
