import React from 'react';
import { 
  Building2, Users, FileSignature, 
  UserCheck, LineChart, BrainCircuit, Clock4,
  CheckCircle, Medal, Radar, FileText,
  ShieldAlert, Database, Settings as SettingsIcon,
  History, Command
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Sidebar({ isMobileMenuOpen, setIsMobileMenuOpen, activeTab, handleTabChange }) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const navItems = [
    { id: 'dashboard', label: t('sidebar.dashboard'), icon: Building2 },
    { id: 'officer-performance', label: t('sidebar.officerPerformance'), icon: UserCheck },
    { id: 'investigation-analytics', label: t('sidebar.investigationAnalytics'), icon: LineChart },
    { id: 'ai-investigation', label: t('sidebar.aiInvestigation'), icon: BrainCircuit },
    { id: 'delay-analysis', label: t('sidebar.delayAnalysis'), icon: Clock4 },
    { id: 'investigation-quality', label: t('sidebar.investigationQuality'), icon: CheckCircle },
    { id: 'officer-ranking', label: t('sidebar.officerRanking'), icon: Medal },
    { id: 'predictive-intelligence', label: t('sidebar.predictiveIntelligence'), icon: Radar },
    { id: 'reports', label: t('sidebar.reports'), icon: FileText },
    { id: 'user-management', label: t('sidebar.userManagement'), icon: Users },
    { id: 'role-management', label: t('sidebar.roleManagement'), icon: ShieldAlert },
    { id: 'master-data', label: t('sidebar.masterData'), icon: Database },
    { id: 'settings', label: t('sidebar.settings'), icon: SettingsIcon },
    { id: 'audit-logs', label: t('sidebar.auditLogs'), icon: History },
    { id: 'ai-command-center', label: t('sidebar.aiCommandCenter'), icon: Command }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div className="sidebar-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isMobileMenuOpen ? 'open' : ''}`} style={{ overflowY: 'auto' }}>
        {navItems.map((item) => (
          <div 
            key={item.id}
            className={`sidebar-nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => {
              handleTabChange(item.id);
              navigate('/'); // Ensure we route to Dashboard if on another page
            }}
          >
            <item.icon className="nav-icon" size={20} />
            {item.label}
          </div>
        ))}
      </aside>
    </>
  );
}
