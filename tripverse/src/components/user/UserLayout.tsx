import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, Map, PlusCircle, CalendarDays, 
  MapPin, Bookmark, Wallet, Navigation, 
  Bell, Settings, HelpCircle, LogOut 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function UserLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'My Trips', icon: Map, path: '/dashboard/trips' },
    { name: 'Plan a New Trip', icon: PlusCircle, path: '/plan' },
    { name: 'Itinerary Manager', icon: CalendarDays, path: '/dashboard/itinerary' },
    { name: 'Destinations', icon: MapPin, path: '/explore' },
    { name: 'Saved Destinations', icon: Bookmark, path: '/dashboard/saved' },
    { name: 'Expense Tracker', icon: Wallet, path: '/dashboard/expenses' },
    { name: 'Map View', icon: Navigation, path: '/dashboard/map' },
    { name: 'Notifications', icon: Bell, path: '/dashboard/notifications' },
    { name: 'Profile Settings', icon: Settings, path: '/dashboard/profile' },
    { name: 'Support', icon: HelpCircle, path: '/dashboard/support' },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-slate-50">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-full md:w-64 bg-white border-r border-slate-200 flex-shrink-0"
      >
        <div className="p-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Map className="h-6 w-6 text-sky-600" />
            TripVerse
          </h2>
        </div>
        <nav className="px-4 pb-6 space-y-1 overflow-y-auto max-h-[calc(100vh-8rem)]">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-sky-50 text-sky-600 font-medium' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon className={`h-5 w-5 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                {item.name}
              </Link>
            );
          })}
          <div className="pt-4 mt-4 border-t border-slate-100">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </div>
        </nav>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
