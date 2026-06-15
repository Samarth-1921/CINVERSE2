import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

import Dashboard from "../pages/user/Dashboard";
import MovieCatalog from "../pages/user/MovieCatalog";
import MovieDetails from "../pages/user/MovieDetails";
import TheatreSelection from "../pages/user/TheatreSelection";
import ShowtimeSelection from "../pages/user/ShowtimeSelection";
import SeatSelection from "../pages/user/SeatSelection";
import BookingSummary from "../pages/user/BookingSummary";
import BookingConfirmation from "../pages/user/BookingConfirmation";

import AdminDashboard from "../pages/admin/AdminDashboard";
import OwnerDashboard from "../pages/owner/OwnerDashboard";

function AppRoutes() {
  return (
    <Routes>
      {/* Authentication */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* User Flow */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/movies" element={<MovieCatalog />} />
      <Route path="/movie-details" element={<MovieDetails />} />
      <Route path="/theatres" element={<TheatreSelection />} />
      <Route path="/showtimes" element={<ShowtimeSelection />} />
      <Route path="/seats" element={<SeatSelection />} />
      <Route path="/summary" element={<BookingSummary />} />
      <Route path="/confirmation" element={<BookingConfirmation />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />} />

      {/* Theatre Owner */}
      <Route path="/owner" element={<OwnerDashboard />} />
    </Routes>
  );
}

export default AppRoutes;