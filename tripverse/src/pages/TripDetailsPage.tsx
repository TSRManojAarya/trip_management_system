import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import axios from 'axios';
import { format } from 'date-fns';
import { MapPin, Calendar, Users, Wallet, Plus, Trash2, Clock, FileText } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function TripDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('itinerary');

  // New Item States
  const [newItem, setNewItem] = useState({ dayNumber: 1, activityTitle: '', location: '', time: '', notes: '' });
  const [newExpense, setNewExpense] = useState({ category: 'Food', amount: 0, description: '', date: '' });

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const { data } = await axios.get(`/api/trips/${id}`);
        setTrip(data);
      } catch (error) {
        console.error('Error fetching trip', error);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id, navigate]);

  const handleAddItinerary = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`/api/trips/${id}/itinerary`, newItem);
      setTrip(data);
      setNewItem({ dayNumber: 1, activityTitle: '', location: '', time: '', notes: '' });
    } catch (error) {
      console.error('Error adding itinerary', error);
    }
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`/api/trips/${id}/expenses`, newExpense);
      setTrip(data);
      setNewExpense({ category: 'Food', amount: 0, description: '', date: '' });
    } catch (error) {
      console.error('Error adding expense', error);
    }
  };

  const handleDeleteItineraryItem = async (itemId: string) => {
    try {
      const { data } = await axios.delete(`/api/trips/${id}/itinerary/${itemId}`);
      setTrip(data);
    } catch (error) {
      console.error('Error deleting itinerary item', error);
    }
  };

  const handleDeleteExpense = async (expenseId: string) => {
    try {
      const { data } = await axios.delete(`/api/trips/${id}/expenses/${expenseId}`);
      setTrip(data);
    } catch (error) {
      console.error('Error deleting expense', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
      </div>
    );
  }

  if (!trip) return null;

  const totalExpenses = trip.expenses?.reduce((acc: number, curr: any) => acc + curr.amount, 0) || 0;
  const budgetRemaining = trip.budget - totalExpenses;
  const budgetPercentage = Math.min((totalExpenses / trip.budget) * 100, 100);

  // Group expenses by category for chart
  const expensesByCategory = trip.expenses?.reduce((acc: any, curr: any) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const chartData = Object.keys(expensesByCategory || {}).map(key => ({
    name: key,
    value: expensesByCategory[key]
  }));

  const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-slate-50 min-h-screen pb-20"
    >
      {/* Hero Section */}
      <div className="relative h-80 md:h-96">
        <img
          src={trip.coverImage || 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=2000&q=80'}
          alt={trip.tripName}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="text-white">
              <div className="flex items-center gap-2 text-sky-400 font-medium mb-2">
                <MapPin className="h-5 w-5" /> {trip.destination}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{trip.tripName}</h1>
              <div className="flex flex-wrap items-center gap-6 text-slate-300 text-sm md:text-base">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{format(new Date(trip.startDate), 'MMM d, yyyy')} - {format(new Date(trip.endDate), 'MMM d, yyyy')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  <span>{trip.travelers} Travelers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wallet className="h-5 w-5" />
                  <span>₹{trip.budget} Budget</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-1 bg-slate-200/50 p-1 rounded-xl mb-8 w-full max-w-md mx-auto md:mx-0">
          <button
            onClick={() => setActiveTab('itinerary')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'itinerary' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Itinerary
          </button>
          <button
            onClick={() => setActiveTab('budget')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'budget' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Budget Tracker
          </button>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'itinerary' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Trip Itinerary</h2>
                
                {trip.itinerary?.length === 0 ? (
                  <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <Calendar className="h-10 w-10 text-slate-400 mx-auto mb-3" />
                    <p className="text-slate-600">No activities planned yet.</p>
                    <p className="text-sm text-slate-500">Add your first activity using the form.</p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Group by day */}
                    {Array.from(new Set(trip.itinerary.map((i: any) => i.dayNumber))).sort().map((day: any) => (
                      <div key={day} className="relative">
                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                          <span className="bg-sky-100 text-sky-700 px-3 py-1 rounded-lg text-sm">Day {day}</span>
                        </h3>
                        <div className="space-y-4 pl-4 border-l-2 border-slate-100 ml-4">
                          {trip.itinerary.filter((i: any) => i.dayNumber === day).sort((a: any, b: any) => a.time.localeCompare(b.time)).map((item: any, idx: number) => (
                            <div key={idx} className="relative bg-slate-50 rounded-xl p-4 border border-slate-100 hover:border-sky-200 transition-colors">
                              <div className="absolute -left-[21px] top-6 w-3 h-3 bg-sky-500 rounded-full border-2 border-white" />
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-slate-900">{item.activityTitle}</h4>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-sky-600 bg-sky-50 px-2 py-1 rounded-md flex items-center gap-1">
                                    <Clock className="h-3 w-3" /> {item.time}
                                  </span>
                                  <button onClick={() => handleDeleteItineraryItem(item._id)} className="text-slate-400 hover:text-red-500 transition-colors">
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 text-sm text-slate-600 mb-2">
                                <MapPin className="h-4 w-4 text-slate-400" /> {item.location}
                              </div>
                              {item.notes && (
                                <div className="text-sm text-slate-500 bg-white p-3 rounded-lg border border-slate-100 flex items-start gap-2">
                                  <FileText className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                                  <p>{item.notes}</p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'budget' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Budget Overview</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <p className="text-sm text-slate-500 font-medium mb-1">Total Budget</p>
                      <p className="text-2xl font-bold text-slate-900">₹{trip.budget}</p>
                    </div>
                    <div className="bg-sky-50 rounded-xl p-4 border border-sky-100">
                      <p className="text-sm text-sky-600 font-medium mb-1">Total Spent</p>
                      <p className="text-2xl font-bold text-sky-900">₹{totalExpenses}</p>
                    </div>
                    <div className={`rounded-xl p-4 border ${budgetRemaining >= 0 ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
                      <p className={`text-sm font-medium mb-1 ${budgetRemaining >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>Remaining</p>
                      <p className={`text-2xl font-bold ${budgetRemaining >= 0 ? 'text-emerald-900' : 'text-red-900'}`}>₹{budgetRemaining}</p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-slate-600">Budget Progress</span>
                      <span className={budgetPercentage > 100 ? 'text-red-600' : 'text-sky-600'}>
                        {budgetPercentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-3 rounded-full ${budgetPercentage > 100 ? 'bg-red-500' : 'bg-sky-500'}`}
                        style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {chartData.length > 0 && (
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => `₹${value}`} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Expense History</h3>
                  {trip.expenses?.length === 0 ? (
                    <p className="text-slate-500 text-center py-4">No expenses recorded yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {trip.expenses?.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((expense: any, idx: number) => (
                        <div key={idx} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                          <div>
                            <p className="font-bold text-slate-900">{expense.description || expense.category}</p>
                            <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                              <span className="bg-white px-2 py-0.5 rounded border border-slate-200">{expense.category}</span>
                              <span>{format(new Date(expense.date), 'MMM d, yyyy')}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="font-bold text-slate-900 text-lg">
                              ₹{expense.amount}
                            </div>
                            <button onClick={() => handleDeleteExpense(expense._id)} className="text-slate-400 hover:text-red-500 transition-colors">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar Forms */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-24">
              {activeTab === 'itinerary' ? (
                <>
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Add Activity</h3>
                  <form onSubmit={handleAddItinerary} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Day Number</label>
                      <input type="number" min="1" required value={newItem.dayNumber} onChange={e => setNewItem({...newItem, dayNumber: parseInt(e.target.value)})} className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Activity Title</label>
                      <input type="text" required value={newItem.activityTitle} onChange={e => setNewItem({...newItem, activityTitle: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none" placeholder="e.g. Visit Louvre" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                      <input type="text" required value={newItem.location} onChange={e => setNewItem({...newItem, location: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none" placeholder="e.g. Paris, France" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                      <input type="time" required value={newItem.time} onChange={e => setNewItem({...newItem, time: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Notes (Optional)</label>
                      <textarea value={newItem.notes} onChange={e => setNewItem({...newItem, notes: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none" rows={3} placeholder="Any details..." />
                    </div>
                    <button type="submit" className="w-full bg-sky-600 hover:bg-sky-700 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <Plus className="h-4 w-4" /> Add to Itinerary
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Add Expense</h3>
                  <form onSubmit={handleAddExpense} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                      <select required value={newExpense.category} onChange={e => setNewExpense({...newExpense, category: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white">
                        <option value="Food">Food & Dining</option>
                        <option value="Transport">Transportation</option>
                        <option value="Accommodation">Accommodation</option>
                        <option value="Activities">Activities & Tours</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Amount (₹)</label>
                      <input type="number" min="0" step="0.01" required value={newExpense.amount} onChange={e => setNewExpense({...newExpense, amount: parseFloat(e.target.value)})} className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                      <input type="date" required value={newExpense.date} onChange={e => setNewExpense({...newExpense, date: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                      <input type="text" required value={newExpense.description} onChange={e => setNewExpense({...newExpense, description: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none" placeholder="e.g. Dinner at Eiffel Tower" />
                    </div>
                    <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <Plus className="h-4 w-4" /> Record Expense
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
