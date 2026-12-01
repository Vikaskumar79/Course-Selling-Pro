import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Services from "./pages/Services";
import InternshipsAndPlacements from "./pages/InternshipsAndPlacements";
import OpportunityDetail from "./pages/OpportunityDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FollowUs from "./pages/FollowUs";
import Register from "./pages/Register";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#141B2D] text-[#F4F1EA] selection:bg-[#FF5A4E] selection:text-[#141B2D]">
        <ScrollManager />
        <Navbar />

        <div className="flex-1 bg-[#141B2D]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/services" element={<Services />} />
            <Route
              path="/internships"
              element={<InternshipsAndPlacements mode="internship" />}
            />
            <Route
              path="/internships/:id"
              element={<OpportunityDetail type="internship" />}
            />
            <Route
              path="/placements"
              element={<InternshipsAndPlacements mode="placement" />}
            />
            <Route
              path="/placements/:id"
              element={<OpportunityDetail type="placement" />}
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/follow-us" element={<FollowUs />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRole="student">
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;