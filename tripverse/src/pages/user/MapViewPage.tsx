import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import axios from 'axios';
import { MapPin, Search } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in Leaflet + Vite
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function MapViewPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [destinations, setDestinations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeLocation, setActiveLocation] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tripsRes, destsRes] = await Promise.all([
          axios.get('/api/trips'),
          axios.get('/api/destinations')
        ]);
        setTrips(tripsRes.data);
        setDestinations(destsRes.data);
      } catch (error) {
        console.error('Error fetching map data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const mapLocations = destinations.filter(d => d.coordinates?.lat && d.coordinates?.lng);
  
  const filteredLocations = mapLocations.filter(loc => 
    loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    loc.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto mb-4"></div>
          <p className="text-slate-500">Loading interactive map...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 h-[calc(100vh-140px)] flex flex-col"
    >
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Explore Destinations</h1>
          <p className="text-slate-600 mt-1">Discover places and see where you're headed</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-full text-xs font-semibold text-sky-600 border border-sky-100 shadow-sm">
          {mapLocations.length} Locations Mapped
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex-grow flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div className="w-full lg:w-96 border-r border-slate-100 flex flex-col bg-slate-50/50">
          <div className="p-4 bg-white border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search destinations..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none text-sm bg-slate-50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex-grow overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {filteredLocations.length === 0 ? (
              <div className="text-center py-12">
                <MapPin className="h-12 w-12 text-slate-200 mx-auto mb-3" />
                <p className="text-sm text-slate-500">No destinations found.</p>
              </div>
            ) : (
              filteredLocations.map((loc) => (
                <motion.div 
                  key={loc._id} 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveLocation(loc)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                    activeLocation?._id === loc._id 
                      ? 'bg-sky-600 border-sky-600 text-white shadow-lg' 
                      : 'bg-white border-slate-100 hover:border-sky-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-lg shrink-0 ${
                      activeLocation?._id === loc._id ? 'bg-white/20' : 'bg-sky-50 text-sky-600'
                    }`}>
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`font-bold text-sm ${activeLocation?._id === loc._id ? 'text-white' : 'text-slate-900'}`}>
                        {loc.name}
                      </h4>
                      <p className={`text-xs mt-1 ${activeLocation?._id === loc._id ? 'text-sky-100' : 'text-slate-500'}`}>
                        {loc.country}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
        
        {/* Map Area */}
        <div className="flex-grow relative z-0">
          <MapContainer 
            center={activeLocation ? [activeLocation.coordinates.lat, activeLocation.coordinates.lng] : [20, 0]} 
            zoom={activeLocation ? 10 : 2} 
            className="h-full w-full"
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredLocations.map((loc) => (
              <Marker 
                key={loc._id} 
                position={[loc.coordinates.lat, loc.coordinates.lng]}
                eventHandlers={{
                  click: () => setActiveLocation(loc),
                }}
              >
                <Popup className="custom-popup">
                  <div className="p-1">
                    <img 
                      src={loc.images?.[0] || 'https://images.unsplash.com/photo-1488085061387-422e29b40080'} 
                      alt={loc.name}
                      className="w-full h-24 object-cover rounded-lg mb-2"
                    />
                    <h5 className="font-bold text-slate-900 m-0">{loc.name}</h5>
                    <p className="text-xs text-slate-500 m-0">{loc.country}</p>
                    <div className="mt-2 flex items-center justify-between">
                       <span className="text-xs font-bold text-sky-600">★ {loc.rating}</span>
                       <button className="text-[10px] bg-slate-900 text-white px-2 py-1 rounded">View Details</button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </motion.div>
  );
}
