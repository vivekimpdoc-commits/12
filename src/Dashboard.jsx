import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './index.css';
import MainDashboard from './MainDashboard';
import OfficerPerformance from './pages/OfficerPerformance';
import InvestigationAnalytics from './pages/InvestigationAnalytics';
import AIInvestigation from './pages/AIInvestigation';
import DelayAnalysis from './pages/DelayAnalysis';
import InvestigationQuality from './pages/InvestigationQuality';
import OfficerRanking from './pages/OfficerRanking';
import PredictiveIntelligence from './pages/PredictiveIntelligence';
import Reports from './pages/Reports';
import UserManagement from './pages/UserManagement';
import RoleManagement from './pages/RoleManagement';
import MasterData from './pages/MasterData';
import SettingsPage from './pages/Settings';
import AuditLogs from './pages/AuditLogs';
import AICommandCenter from './pages/AICommandCenter';
import Profile from './pages/Profile';
import Notification from './pages/Notification';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

export default function Dashboard({ defaultTab = 'dashboard' }) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [members, setMembers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [ideas, setIdeas] = useState([
    { id: 1, title: 'AI Driven Traffic Management', description: 'Using computer vision for real-time traffic light optimization at major intersections.', category: 'Innovation', status: 'New', date: '2026-07-06', impact: 'Reduce average wait times by 25% and decrease accidents.', resources: 'Camera feeds, AI Processing Unit, Cloud Storage.' },
    { id: 2, title: 'Cybercrime Reporting Portal', description: 'A simplified portal for citizens to quickly report digital fraud with evidence uploads.', category: 'Software Dev', status: 'Approved', date: '2026-07-05', impact: 'Increase reporting efficiency and citizen trust.', resources: 'Web hosting, Secure Database, Support Team.' }
  ]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.tab) {
      setActiveTab(location.state.tab);
    }
  }, [location.state]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="app-container">
      <Header isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />

      <div className="dashboard-layout">
        <Sidebar 
          isMobileMenuOpen={isMobileMenuOpen} 
          setIsMobileMenuOpen={setIsMobileMenuOpen} 
          activeTab={activeTab} 
          handleTabChange={handleTabChange} 
        />

        <main className="main-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', overflowY: 'auto', width: '100%' }}>
          {activeTab === 'dashboard' && <MainDashboard members={members} projects={projects} ideas={ideas} setActiveTab={setActiveTab} />}
          {activeTab === 'officer-performance' && <OfficerPerformance />}
          {activeTab === 'investigation-analytics' && <InvestigationAnalytics />}
          {activeTab === 'ai-investigation' && <AIInvestigation />}
          {activeTab === 'delay-analysis' && <DelayAnalysis />}
          {activeTab === 'investigation-quality' && <InvestigationQuality />}
          {activeTab === 'officer-ranking' && <OfficerRanking />}
          {activeTab === 'predictive-intelligence' && <PredictiveIntelligence />}
          {activeTab === 'reports' && <Reports />}
          {activeTab === 'user-management' && <UserManagement />}
          {activeTab === 'role-management' && <RoleManagement />}
          {activeTab === 'master-data' && <MasterData />}
          {activeTab === 'settings' && <SettingsPage />}
          {activeTab === 'audit-logs' && <AuditLogs />}
          {activeTab === 'ai-command-center' && <AICommandCenter />}
          {activeTab === 'profile' && <Profile />}
          {activeTab === 'notification' && <Notification />}
        </main>
      </div>

      <Footer />
    </div>
  );
}
