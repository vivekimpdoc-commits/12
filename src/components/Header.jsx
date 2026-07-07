import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, LogOut, Menu, X, Bell, User } from 'lucide-react';

export default function Header({ isMobileMenuOpen, setIsMobileMenuOpen }) {
  const navigate = useNavigate();

  return (
    <header className="app-header" style={{ position: 'relative' }}>
      <button 
        className="mobile-menu-toggle"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div className="header-title-container">
        <Shield className="header-icon" size={32} />
        <h1 className="header-title">UP Police AI Investigation <span>(Command Center)</span></h1>
      </div>
      <p className="header-subtitle" style={{ paddingRight: '150px' }}>Advanced Analytics & Investigative Intelligence Platform | Innovation - Integration - Implementation</p>
      
      <div style={{ position: 'absolute', right: '1.5rem', top: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={() => navigate('/', { state: { tab: 'notification' } })} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>
          <Bell size={20} />
        </button>
        <button onClick={() => navigate('/', { state: { tab: 'profile' } })} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>
          <User size={20} />
        </button>
        {/* Logout Button */}
        <button onClick={() => navigate('/login')} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(255,255,255,0.1)',
          color: 'white',
          textDecoration: 'none',
          padding: '0.5rem 1rem',
          borderRadius: '2rem',
          fontSize: '0.85rem',
          fontWeight: '600',
          backdropFilter: 'blur(4px)',
          border: '1px solid rgba(255,255,255,0.2)',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
}
