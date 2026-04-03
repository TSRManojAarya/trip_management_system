import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Map, Calendar, Bookmark, Activity, ArrowRight } from 'lucide-react';

export default function UserDashboardPage() {
  const [stats, setStats] = useState({
    totalTrips: 0,
    upcomingTrips: 0,
    savedDestinations: 0,
    recentActivity: [] as any[]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data } = await axios.get('/api/user/dashboard');
        setStats(data);
      } catch (error) {
        console.error('Error fetching dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading dashboard...</div>;
  }

  const statCards = [
    { title: 'Total Trips', value: stats.totalTrips, icon: Map, color: 'text-sky-600', bg: 'bg-sky-50' },
    { title: 'Upcoming Trips', value: stats.upcomingTrips, icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Saved Destinations', value: stats.savedDestinations, icon: Bookmark, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Welcome Back!</h1>
        <p className="text-slate-600 mt-1">Here's an overview of your travel activity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4"
          >
            <div className={`${stat.bg} p-4 rounded-xl`}>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>
              <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Activity className="h-5 w-5 text-sky-600" />
            Recent Activity
          </h2>
        </div>
        <div className="p-6">
          {stats.recentActivity.length === 0 ? (
            <p className="text-slate-500 text-center py-4">No recent activity.</p>
          ) : (
            <div className="space-y-4">
              {stats.recentActivity.map((activity, idx) => (
                <div key={idx} className="flex items-start gap-4 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                  <div className="h-2 w-2 mt-2 rounded-full bg-sky-500" />
                  <div>
                    <p className="text-slate-800 font-medium">{activity.description}</p>
                    <p className="text-xs text-slate-500">{new Date(activity.date).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
