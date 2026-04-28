import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Login from "./pages/Login";
import LandingPage from "./pages/LandingPage";
import ComingSoon from "./pages/ComingSoon";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import Dashboard from "./pages/Dashboard";
import UpdateResume from "./pages/UpdateResume";
import PublicProfile from "./pages/PublicProfile";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import { CurateResume, Versions, Settings } from "./pages/Placeholders";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<ComingSoon />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />

          {/* Dashboard — nested layout, all children protected */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="curate" element={<CurateResume />} />
            <Route path="update" element={<UpdateResume />} />
            <Route path="versions" element={<Versions />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Protected edit-profile */}
          <Route
            path="/edit-profile"
            element={
              <ProtectedRoute>
                <Register />
              </ProtectedRoute>
            }
          />

          {/* Public profile — disabled during coming-soon mode */}
          {/* Uncomment these when going live:
          <Route path="/:username" element={<PublicProfile />} />
          <Route path="/:username/links" element={<PublicProfile forceTemplate={1} />} />
          <Route path="/:username/form" element={<PublicProfile forceTemplate={2} />} />
          */}

          {/* All other routes → 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
