import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AgeGate } from './components/AgeGate';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { ListingDetail } from './components/ListingDetail';
import { VendorDashboard } from './components/VendorDashboard';
import { VendorDetail } from './pages/VendorDetail';
import { useTranslation } from 'react-i18next';

function App() {
  const [ageGateAccepted, setAgeGateAccepted] = useState(false);
  useTranslation(); // mount i18n

  const handleAgeGateAccept = () => {
    setAgeGateAccepted(true);
  };

  if (!ageGateAccepted) {
    return <AgeGate onAccept={handleAgeGateAccept} />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 dark:text-gray-100">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/listing/:id" element={<ListingDetail />} />
            <Route path="/dashboard" element={<VendorDashboard />} />
            <Route path="/vendor/:id" element={<VendorDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;