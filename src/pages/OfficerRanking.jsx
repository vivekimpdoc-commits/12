import React from 'react';
import { Medal, AlertOctagon, Zap, FileText, TrendingUp } from 'lucide-react';
import './OfficerRanking.css';

export default function OfficerRanking() {
  const topOfficers = [
    { rank: 1, name: 'Insp. R. Sharma', id: 'UP1234', score: 98, badge: 'Gold' },
    { rank: 2, name: 'SI K. Singh', id: 'UP8832', score: 95, badge: 'Silver' },
    { rank: 3, name: 'Insp. A. Patel', id: 'UP4521', score: 91, badge: 'Bronze' },
  ];

  const bottomOfficers = [
    { rank: 1, name: 'SI V. Kumar', id: 'UP9921', score: 45, issue: 'Poor Case Documentation' },
    { rank: 2, name: 'Insp. D. Yadav', id: 'UP3342', score: 48, issue: 'High Pendency Rate' },
    { rank: 3, name: 'SI M. Ali', id: 'UP1123', score: 52, issue: 'Low Conviction Support' },
  ];

  const fastestOfficers = [
    { rank: 1, name: 'SI N. Gupta', id: 'UP5678', metric: '12 Days Avg' },
    { rank: 2, name: 'Insp. T. Rai', id: 'UP2234', metric: '14 Days Avg' },
  ];

  const bestDocOfficers = [
    { rank: 1, name: 'Insp. L. Mishra', id: 'UP8890', metric: '100% Annexures' },
    { rank: 2, name: 'SI S. Tiwari', id: 'UP7765', metric: '98% FSL Complete' },
  ];

  const mostImproved = [
    { rank: 1, name: 'SI B. Singh', id: 'UP3456', metric: '+24% Score Increase' },
    { rank: 2, name: 'Insp. P. Joshi', id: 'UP9012', metric: '+18% Score Increase' },
  ];

  return (
    <div className="ranking-container">
      <div className="ranking-header">
        <h2 className="ranking-title">Officer Ranking & Gamification</h2>
        <p className="ranking-subtitle">Performance leaderboards based on AI investigation metrics</p>
      </div>

      <div className="ranking-grid">
        
        {/* Top Officers Panel */}
        <div className="ranking-panel top-performers">
          <div className="panel-header-custom">
            <Medal size={24} color="#fbbf24" />
            <h3>Top Officers</h3>
          </div>
          <div className="ranking-list">
            {topOfficers.map(officer => (
              <div key={officer.id} className="ranking-item gold-accent">
                <div className="rank-number">{officer.rank}</div>
                <div className="officer-details">
                  <h4>{officer.name}</h4>
                  <span>Badge ID: {officer.id}</span>
                </div>
                <div className="officer-score">
                  <span className="score-val">{officer.score}</span>
                  <span className="score-lbl">Score</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Officers Panel */}
        <div className="ranking-panel bottom-performers">
          <div className="panel-header-custom">
            <AlertOctagon size={24} color="#ef4444" />
            <h3>Flagged for Training (Bottom)</h3>
          </div>
          <div className="ranking-list">
            {bottomOfficers.map(officer => (
              <div key={officer.id} className="ranking-item red-accent">
                <div className="rank-number danger">{officer.rank}</div>
                <div className="officer-details">
                  <h4>{officer.name}</h4>
                  <span className="issue-text">{officer.issue}</span>
                </div>
                <div className="officer-score danger-score">
                  <span className="score-val">{officer.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fastest Officers */}
        <div className="ranking-panel specialty-panel">
          <div className="panel-header-custom">
            <Zap size={24} color="#3b82f6" />
            <h3>Fastest Officers</h3>
          </div>
          <div className="ranking-list compact">
            {fastestOfficers.map(officer => (
              <div key={officer.id} className="ranking-item blue-accent compact-item">
                <div className="officer-details">
                  <h4>{officer.name}</h4>
                </div>
                <div className="officer-metric">{officer.metric}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Documentation */}
        <div className="ranking-panel specialty-panel">
          <div className="panel-header-custom">
            <FileText size={24} color="#8b5cf6" />
            <h3>Best Documentation</h3>
          </div>
          <div className="ranking-list compact">
            {bestDocOfficers.map(officer => (
              <div key={officer.id} className="ranking-item purple-accent compact-item">
                <div className="officer-details">
                  <h4>{officer.name}</h4>
                </div>
                <div className="officer-metric">{officer.metric}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Improved */}
        <div className="ranking-panel specialty-panel">
          <div className="panel-header-custom">
            <TrendingUp size={24} color="#10b981" />
            <h3>Most Improved</h3>
          </div>
          <div className="ranking-list compact">
            {mostImproved.map(officer => (
              <div key={officer.id} className="ranking-item green-accent compact-item">
                <div className="officer-details">
                  <h4>{officer.name}</h4>
                </div>
                <div className="officer-metric highlight-green">{officer.metric}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
