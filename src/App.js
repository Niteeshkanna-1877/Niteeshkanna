import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Components/Login";
import Home from "./Home";
import Dashboard from "./Pages/Dashboard";
import Profile from "./Pages/Profile";
import OurServices from "./Pages/OurServices";
import AboutUs from "./Pages/AboutUs";
import Settings from "./Pages/Settings";
import ServiceDetails from "./Pages/ServiceDetails";
import Bookings from "./Pages/Bookings";
import BookStore from "./Pages/BookStore";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Home />}>
          <Route index element={<Dashboard />} />
        </Route>

        <Route path="/profile" element={<Home />}>
          <Route index element={<Profile />} />
        </Route>

        <Route path="/our-services" element={<Home />}>
          <Route index element={<OurServices />} />
        </Route>

        <Route path="/our-services/:id" element={<Home />}>
          <Route index element={<ServiceDetails />} />
        </Route>

        <Route path="/bookings" element={<Home />}>
          <Route index element={<Bookings />} />
        </Route>

        {/* ✅ BOOK STORE PAGE */}
        <Route path="/book-store" element={<Home />}>
          <Route index element={<BookStore />} />
        </Route>

        <Route path="/aboutus" element={<Home />}>
          <Route index element={<AboutUs />} />
        </Route>

        <Route path="/settings" element={<Home />}>
          <Route index element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;