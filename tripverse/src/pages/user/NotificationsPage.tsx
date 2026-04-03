import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Bell, Calendar, MapPin, Info, CheckCircle, XCircle } from 'lucide-react';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mocking notifications for now
    setTimeout(() => {
      setNotifications([
        {
          id: 1,
          type: 'reminder',
          title: 'Upcoming Trip: Paris',
          message: 'Your trip to Paris starts in 3 days. Make sure you have all your documents ready.',
          date: new Date().toISOString(),
          read: false,
          icon: Calendar,
          color: 'text-sky-600',
          bg: 'bg-sky-50'
        },
        {
          id: 2,
          type: 'suggestion',
          title: 'Destination Suggestion',
          message: 'Based on your saved destinations, you might love exploring the Amalfi Coast.',
          date: new Date(Date.now() - 86400000).toISOString(),
          read: true,
          icon: MapPin,
          color: 'text-emerald-600',
          bg: 'bg-emerald-50'
        },
        {
          id: 3,
          type: 'system',
          title: 'System Update',
          message: 'TripVerse has been updated with new features including an improved expense tracker.',
          date: new Date(Date.now() - 172800000).toISOString(),
          read: true,
          icon: Info,
          color: 'text-indigo-600',
          bg: 'bg-indigo-50'
        }
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading notifications...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Notifications</h1>
          <p className="text-slate-600 mt-1">Stay updated on your trips and system alerts</p>
        </div>
        {notifications.some(n => !n.read) && (
          <button
            onClick={markAllAsRead}
            className="text-sm font-medium text-sky-600 hover:text-sky-700 transition-colors flex items-center gap-1"
          >
            <CheckCircle className="h-4 w-4" />
            Mark all as read
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {notifications.length === 0 ? (
          <div className="p-12 text-center">
            <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">All caught up!</h3>
            <p className="text-slate-600">You have no new notifications.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-6 flex gap-4 transition-colors ${notification.read ? 'bg-white' : 'bg-sky-50/30'}`}
              >
                <div className={`${notification.bg} p-3 rounded-xl h-fit flex-shrink-0`}>
                  <notification.icon className={`h-6 w-6 ${notification.color}`} />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`font-bold ${notification.read ? 'text-slate-800' : 'text-slate-900'}`}>
                      {notification.title}
                    </h3>
                    <span className="text-xs font-medium text-slate-500 whitespace-nowrap ml-4">
                      {new Date(notification.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className={`text-sm ${notification.read ? 'text-slate-600' : 'text-slate-800 font-medium'}`}>
                    {notification.message}
                  </p>
                  
                  <div className="mt-4 flex gap-3">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-xs font-medium text-sky-600 hover:text-sky-700 transition-colors"
                      >
                        Mark as read
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="text-xs font-medium text-slate-400 hover:text-red-600 transition-colors flex items-center gap-1"
                    >
                      <XCircle className="h-3 w-3" />
                      Remove
                    </button>
                  </div>
                </div>
                {!notification.read && (
                  <div className="h-2 w-2 rounded-full bg-sky-500 mt-2 flex-shrink-0" />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
