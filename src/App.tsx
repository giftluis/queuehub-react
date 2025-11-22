// src/App.tsx
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { ReportingDashboard } from "./pages/ReportingDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";

// New stub pages
import QueueScreen from "./pages/QueueScreen";
import TicketKiosk from "./pages/TicketKiosk";
import Appointments from "./pages/Appointments";
import Shops from "./pages/Shops";
import Monitoring from "./pages/Monitoring";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />

          {/* Protected area with shared Layout */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />

            {/* Core functional screens */}
            <Route path="queue" element={<QueueScreen />} />
            <Route path="kiosk" element={<TicketKiosk />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="shops" element={<Shops />} />
            <Route path="monitoring" element={<Monitoring />} />

            {/* Reporting Views (already working) */}
            {/* Reporting Views */}
            <Route
              path="reports/dashboard"
              element={<ReportingDashboard view="overview" />}
            />
            <Route
              path="reports/abandonment"
              element={<ReportingDashboard view="abandonment" />}
            />
            <Route
              path="reports/cancellation"
              element={<ReportingDashboard view="cancellations" />}
            />
            <Route
              path="reports/nps"
              element={<ReportingDashboard view="nps" />}
            />
            <Route
              path="reports/nps-trend"
              element={<ReportingDashboard view="nps" />}
            />
            <Route
              path="reports/nps-by-till"
              element={<ReportingDashboard view="nps-by-till" />}
            />
            <Route
              path="reports/predictive/utilization"
              element={<ReportingDashboard view="predictive-utilization" />}
            />
            <Route
              path="reports/predictive/sentiment"
              element={<ReportingDashboard view="predictive-sentiment" />}
            />
            <Route
              path="reports/sentiment/insights"
              element={<ReportingDashboard view="sentiment-insights" />}
            />
            <Route
              path="reports/tills/availability"
              element={<ReportingDashboard view="till-availability" />}
            />
            <Route
              path="reports/tills/utilisation"
              element={<ReportingDashboard view="till-utilisation" />}
            />
            <Route
              path="reports/tills/performance"
              element={<ReportingDashboard view="till-performance" />}
            />
            <Route
              path="reports/tills/assignments"
              element={<ReportingDashboard view="till-assignments" />}
            />
            <Route
              path="reports/agents/utilisation"
              element={<ReportingDashboard view="agent-utilisation" />}
            />
            <Route
              path="reports/graphical"
              element={<ReportingDashboard view="graphical" />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}