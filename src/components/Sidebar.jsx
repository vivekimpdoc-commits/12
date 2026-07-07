import React from 'react';
import { 
  Building2, Users, FileSignature, 
  UserCheck, LineChart, BrainCircuit, Clock4,
  CheckCircle, Medal, Radar, FileText,
  ShieldAlert, Database, Settings as SettingsIcon,
  History, Command
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ isMobileMenuOpen, setIsMobileMenuOpen, activeTab, handleTabChange }) {
  const navigate = useNavigate();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Building2 },
    { id: 'officer-performance', label: 'Officer Performance', icon: UserCheck },
    { id: 'investigation-analytics', label: 'Investigation Analytics', icon: LineChart },
    { id: 'ai-investigation', label: 'AI Investigation', icon: BrainCircuit },
    { id: 'delay-analysis', label: 'Delay Analysis', icon: Clock4 },
    { id: 'investigation-quality', label: 'Investigation Quality', icon: CheckCircle },
    { id: 'officer-ranking', label: 'Officer Ranking', icon: Medal },
    { id: 'predictive-intelligence', label: 'Predictive Intelligence', icon: Radar },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'user-management', label: 'User Management', icon: Users },
    { id: 'role-management', label: 'Role Management', icon: ShieldAlert },
    { id: 'master-data', label: 'Master Data', icon: Database },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
    { id: 'audit-logs', label: 'Audit Logs', icon: History },
    { id: 'ai-command-center', label: 'AI Command Center', icon: Command }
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
