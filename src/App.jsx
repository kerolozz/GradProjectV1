import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Pages
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import InfluencerDashboardPage from './pages/InfluencerDashboardPage';
import CampaignsPage from './pages/CampaignsPage';
import CreatorsPage from './pages/CreatorsPage';
import MessagesPage from './pages/MessagesPage';
import NotificationsPage from './pages/NotificationsPage';

// Landing Page
import LandingPage from './pages/landing';

function App() {
  const [activeRole, setActiveRole] = useState('owner'); // 'owner' or 'influencer'
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Set to true for development

  // If not authenticated, show landing page
  if (!isAuthenticated) {
    return <LandingPage />;
  }

  return (
    <Router>
      <Layout activeRole={activeRole}>
        <Routes>
          {/* Default redirect based on role */}
          <Route 
            path="/" 
            element={
              <Navigate to={activeRole === 'owner' ? '/owner/dashboard' : '/influencer/dashboard'} replace />
            } 
          />

          {/* Owner Routes */}
          <Route path="/owner/dashboard" element={<OwnerDashboardPage />} />
          <Route path="/owner/campaigns" element={<CampaignsPage />} />
          <Route path="/owner/campaigns/create" element={<div className="p-8 text-white">Create Campaign Page - Coming Soon</div>} />
          <Route path="/owner/invitations" element={<div className="p-8 text-white">Invitations Page - Coming Soon</div>} />
          <Route path="/owner/applications" element={<div className="p-8 text-white">Applications Page - Coming Soon</div>} />
          <Route path="/owner/creators" element={<CreatorsPage />} />
          <Route path="/owner/channels" element={<div className="p-8 text-white">Channel Management Page - Coming Soon</div>} />
          <Route path="/owner/calendar" element={<div className="p-8 text-white">Content Calendar Page - Coming Soon</div>} />
          <Route path="/owner/analytics" element={<div className="p-8 text-white">Analytics Page - Coming Soon</div>} />

          {/* Influencer Routes */}
          <Route path="/influencer/dashboard" element={<InfluencerDashboardPage />} />
          <Route path="/influencer/discover" element={<div className="p-8 text-white">Discover Campaigns Page - Coming Soon</div>} />
          <Route path="/influencer/applications" element={<div className="p-8 text-white">My Applications Page - Coming Soon</div>} />
          <Route path="/influencer/offers" element={<div className="p-8 text-white">Offers Page - Coming Soon</div>} />
          <Route path="/influencer/submissions" element={<div className="p-8 text-white">Submissions Page - Coming Soon</div>} />
          <Route path="/influencer/channels" element={<div className="p-8 text-white">Channel Management Page - Coming Soon</div>} />
          <Route path="/influencer/calendar" element={<div className="p-8 text-white">Content Calendar Page - Coming Soon</div>} />
          <Route path="/influencer/analytics" element={<div className="p-8 text-white">Analytics Page - Coming Soon</div>} />

          {/* Common Routes */}
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
