import React from 'react';
import { ShieldAlert, Activity, Users, Radar, Bell, Search, MapPin, Fingerprint } from 'lucide-react';
import './MainDashboard.css';

export default function MainDashboard() {
  const recentAlerts = [
    { id: 1, type: 'critical', message: 'Facial Recognition Match: Suspect #409 at Sector 4 Station.', time: 'Just Now', icon: Fingerprint },
    { id: 2, type: 'warning', message: 'Unusual Crowd Gathering detected via Drone Feed 04.', time: '12 mins ago', icon: Users },
    { id: 3, type: 'info', message: 'Predictive Model updated for Zone B.', time: '1 hour ago', icon: Activity },
    { id: 4, type: 'critical', message: 'Vehicle License Plate match (Stolen) on Highway 22.', time: '2 hours ago', icon: Search },
  ];

  return (
    <div className="main-dash-container">
      <div className="main-dash-header">
        <h2 className="main-dash-title">AI Command Center Live Overview</h2>
        <p className="main-dash-subtitle">Real-time artificial intelligence surveillance and investigation metrics</p>
      </div>

      {/* Top Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card stat-cases">
          <div className="stat-icon-wrapper">
            <Search size={28} />
          </div>
          <div className="stat-content">
            <h3>Active Cases</h3>
            <p className="stat-number">1,492</p>
            <span className="stat-label text-success">+12% resolution rate</span>
          </div>
        </div>

        <div className="stat-card stat-flags">
          <div className="stat-icon-wrapper">
            <Radar size={28} />
          </div>
          <div className="stat-content">
            <h3>AI Anomalies</h3>
            <p className="stat-number">84</p>
            <span className="stat-label text-danger">Pending Review</span>
          </div>
        </div>

        <div className="stat-card stat-alerts">
          <div className="stat-icon-wrapper">
            <ShieldAlert size={28} />
          </div>
          <div className="stat-content">
            <h3>Priority Alerts</h3>
            <p className="stat-number">5</p>
            <span className="stat-label">Immediate Action Required</span>
          </div>
        </div>

        <div className="stat-card stat-officers">
          <div className="stat-icon-wrapper">
            <MapPin size={28} />
          </div>
          <div className="stat-content">
            <h3>Units Deployed</h3>
            <p className="stat-number">342</p>
            <span className="stat-label">Currently in field</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="dashboard-content-grid">
        
        {/* Live Threat Feed Panel */}
        <div className="dash-panel threat-feed-panel">
          <div className="panel-header">
            <h3><Bell size={18} /> Live Threat Feed</h3>
            <div className="pulse-indicator"></div>
          </div>
          <div className="panel-content">
            <ul className="threat-list">
              {recentAlerts.map(alert => (
                <li key={alert.id} className={`threat-item ${alert.type}`}>
                  <div className="threat-icon">
                    <alert.icon size={20} />
                  </div>
                  <div className="threat-details">
                    <h4>{alert.message}</h4>
                    <span className="threat-time">{alert.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* AI System Status Panel */}
        <div className="dash-panel insights-panel">
          <div className="panel-header">
            <h3><Activity size={18} /> System Intelligence</h3>
          </div>
          <div className="panel-content insights-content">
            <div className="insight-row">
              <span className="insight-label">Facial Recognition Model:</span>
              <span className="insight-value text-success">Online (99.8% Acc)</span>
            </div>
            <div className="insight-row">
              <span className="insight-label">Drone Surveillance Grid:</span>
              <span className="insight-value text-primary">Active - 42 Units</span>
            </div>
            <div className="insight-row">
              <span className="insight-label">Predictive Crime DB:</span>
              <span className="insight-value text-warning">Syncing... 92%</span>
            </div>
            <div className="insight-row" style={{ marginTop: '2rem' }}>
              <div className="progress-container">
                <div className="progress-header">
                  <span>Server Processing Load</span>
                  <span>45%</span>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: '45%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
