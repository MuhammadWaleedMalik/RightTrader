import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Layout from './components/layout/Layout';
import Dashboard from './views/dashboard/Dashboard';
import DashboardHome from './views/dashboard/DashboardHome';
import Markets from './views/dashboard/Markets';
import Home from './views/Home';
import About from './views/About';
import Contact from './views/Contact';
import Pricing from './views/Pricing';
import Login from './views/auth/Login';
import Signup from './views/auth/Signup';
import Terms from './views/legal/Terms';
import Privacy from './views/legal/Privacy';
import Cookies from './views/legal/Cookies';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Public routes with layout */}
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="terms" element={<Terms />} />
                <Route path="privacy" element={<Privacy />} />
                <Route path="cookies" element={<Cookies />} />
              </Route>

              {/* Auth routes without layout */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Protected dashboard routes */}
              <Route
                path="/explore"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              >
                <Route index element={<DashboardHome />} />
                <Route path="markets" element={<Markets />} />
                <Route path="portfolio" element={<div>Portfolio Page</div>} />
                <Route path="watchlist" element={<div>Watchlist Page</div>} />
                <Route path="settings" element={<div>Settings Page</div>} />
              </Route>
            </Routes>
          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;