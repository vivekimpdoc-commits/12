import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, LogOut, Menu, X, Bell, User, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Header({ isMobileMenuOpen, setIsMobileMenuOpen }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'hi' : 'en';
    i18n.changeLanguage(newLang);
  };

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
        <h1 className="header-title">{t('header.title')} <span>(Command Center)</span></h1>
      </div>
      <p className="header-subtitle" style={{ paddingRight: '220px' }}>{t('header.subtitle')}</p>
      
      <div style={{ position: 'absolute', right: '1.5rem', top: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        
        {/* Language Toggle Button */}
        <button onClick={toggleLanguage} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(255,255,255,0.1)',
          color: 'white',
          border: '1px solid rgba(255,255,255,0.2)',
          padding: '0.5rem 1rem',
          borderRadius: '2rem',
          cursor: 'pointer',
          fontWeight: 'bold',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
        >
          <Globe size={18} />
          {i18n.language === 'en' ? 'HI' : 'EN'}
        </button>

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
          {t('sidebar.logout')}
        </button>
      </div>
    </header>
  );
}
