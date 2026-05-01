import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Login from "./pages/Login";
import LandingPage from "./pages/LandingPage";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import Dashboard from "./pages/Dashboard";
import PortfolioLayout from "./pages/PortfolioLayout";
import Templates from "./pages/Templates";
import PortfolioItems from "./pages/PortfolioItems";
import UpdateResume from "./pages/UpdateResume";
import Settings from "./pages/Settings";
import PublicProfile from "./pages/PublicProfile";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import { CurateResume, Versions } from "./pages/Placeholders";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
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
            <Route path="portfolio" element={<PortfolioLayout />}>
              <Route index element={<Templates />} />
              <Route path="templates" element={<Templates />} />
              <Route path="items" element={<PortfolioItems />} />
            </Route>
            <Route path="curate" element={<CurateResume />} />
            <Route path="versions" element={<Versions />} />
          </Route>

          {/* Account — nested layout */}
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Resume — nested layout for specific resume actions */}
          <Route
            path="/resume"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="update" element={<UpdateResume />} />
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

          {/* Public profile — keep at bottom so it doesn't swallow /dashboard */}
          <Route path="/:username" element={<PublicProfile />} />
          <Route path="/:username/links" element={<PublicProfile forceTemplate={1} />} />
          <Route path="/:username/form" element={<PublicProfile forceTemplate={2} />} />

          {/* 404 Not Found — catch all at the end */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
