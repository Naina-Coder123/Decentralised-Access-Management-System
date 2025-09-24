import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import LandingPage from './pages/LandingPage';
import IssuerDashboard from './pages/IssuerDashboard';
import HolderDashboard from './pages/HolderDashboard';
import VerifierDashboard from './pages/VerifierDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Navigation />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/issuer" element={<IssuerDashboard />} />
          <Route path="/holder" element={<HolderDashboard />} />
          <Route path="/verifier" element={<VerifierDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;