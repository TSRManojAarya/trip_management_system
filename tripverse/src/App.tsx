import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import ExplorePage from './pages/ExplorePage';
import TripPlannerPage from './pages/TripPlannerPage';
import TripDetailsPage from './pages/TripDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminLayout from './components/admin/AdminLayout';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminDestinationsPage from './pages/AdminDestinationsPage';
import AdminTripsPage from './pages/AdminTripsPage';
import AdminAnalyticsPage from './pages/AdminAnalyticsPage';
import AdminAnnouncementsPage from './pages/AdminAnnouncementsPage';
import AdminSettingsPage from './pages/AdminSettingsPage';
import UserLayout from './components/user/UserLayout';
import UserDashboardPage from './pages/user/UserDashboardPage';
import MyTripsPage from './pages/user/MyTripsPage';
import ItineraryManagerPage from './pages/user/ItineraryManagerPage';
import SavedDestinationsPage from './pages/user/SavedDestinationsPage';
import ExpenseTrackerPage from './pages/user/ExpenseTrackerPage';
import MapViewPage from './pages/user/MapViewPage';
import NotificationsPage from './pages/user/NotificationsPage';
import ProfileSettingsPage from './pages/user/ProfileSettingsPage';
import SupportPage from './pages/user/SupportPage';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return <>{children}</>;
};

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (!user || user.role !== 'admin') return <Navigate to="/dashboard" />;
  return <>{children}</>;
};

const MainLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900">
    <Navbar />
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Main App Routes */}
          <Route path="/" element={<MainLayout><LandingPage /></MainLayout>} />
          <Route path="/login" element={<MainLayout><LoginPage /></MainLayout>} />
          <Route path="/register" element={<MainLayout><RegisterPage /></MainLayout>} />
          <Route path="/explore" element={<MainLayout><ExplorePage /></MainLayout>} />
          {/* User Dashboard Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><MainLayout><UserLayout /></MainLayout></ProtectedRoute>}>
            <Route index element={<UserDashboardPage />} />
            <Route path="trips" element={<MyTripsPage />} />
            <Route path="itinerary" element={<ItineraryManagerPage />} />
            <Route path="saved" element={<SavedDestinationsPage />} />
            <Route path="expenses" element={<ExpenseTrackerPage />} />
            <Route path="map" element={<MapViewPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="profile" element={<ProfileSettingsPage />} />
            <Route path="support" element={<SupportPage />} />
          </Route>
          
          <Route path="/plan" element={<ProtectedRoute><MainLayout><TripPlannerPage /></MainLayout></ProtectedRoute>} />
          <Route path="/trips/:id" element={<ProtectedRoute><MainLayout><TripDetailsPage /></MainLayout></ProtectedRoute>} />

          {/* Admin Portal Routes */}
          <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="destinations" element={<AdminDestinationsPage />} />
            <Route path="trips" element={<AdminTripsPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="announcements" element={<AdminAnnouncementsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}


