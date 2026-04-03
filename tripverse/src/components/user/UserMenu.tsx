import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  User, LogOut, LayoutDashboard, Map, PlusCircle, 
  CalendarDays, MapPin, Bookmark, Wallet, Navigation, 
  Bell, Settings, HelpCircle, ChevronDown
} from 'lucide-react';

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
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
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-full font-medium transition-colors shadow-sm"
      >
        <div className="h-6 w-6 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs font-bold">
          {user?.name?.charAt(0) || 'U'}
        </div>
        <span className="hidden sm:inline">{user?.name || 'Account'}</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-64 bg-white/90 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50"
          >
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
              <p className="font-bold text-slate-900 truncate">{user?.name}</p>
              <p className="text-sm text-slate-500 truncate">{user?.email}</p>
            </div>
            <div className="max-h-96 overflow-y-auto py-2">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-sky-50 hover:text-sky-600 transition-colors"
                >
                  <item.icon className="h-4 w-4 text-slate-400 group-hover:text-sky-600" />
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="p-2 border-t border-slate-100 bg-slate-50/50">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
