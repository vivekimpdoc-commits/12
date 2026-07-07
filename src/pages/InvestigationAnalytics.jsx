import React, { useState } from 'react';
import { ShieldCheck, Clock, FileWarning, Bot, Search, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './InvestigationAnalytics.css';

export default function InvestigationAnalytics() {
  const [activeLevel, setActiveLevel] = useState('HQ');

  const levels = [
    { id: 'HQ', label: 'HQ Wise' },
    { id: 'Zone', label: 'Zone Wise' },
    { id: 'Range', label: 'Range Wise' },
    { id: 'District', label: 'District Wise' },
    { id: 'CO', label: 'CO Wise' },
    { id: 'SHO', label: 'SHO Wise' },
    { id: 'Officer', label: 'Officer Wise' },
  ];

  // Dummy Data for the selected level
  const mockMetrics = {
    resolutionRate: '78.4%',
    avgTime: '14 Days',
    pendingCases: '1,204',
    aiScore: '85%'
  };

  const mockLeaderboard = [
    { rank: 1, name: activeLevel === 'HQ' ? 'Uttar Pradesh' : activeLevel === 'Zone' ? 'Lucknow Zone' : activeLevel === 'Range' ? 'Varanasi Range' : activeLevel === 'District' ? 'Gautam Buddha Nagar' : activeLevel === 'CO' ? 'Circle 1' : activeLevel === 'SHO' ? 'Sector 39 PS' : 'Insp. R. Sharma', score: 92, cases: 450, trend: 'up' },
    { rank: 2, name: activeLevel === 'HQ' ? '-' : activeLevel === 'Zone' ? 'Agra Zone' : activeLevel === 'Range' ? 'Kanpur Range' : activeLevel === 'District' ? 'Lucknow' : activeLevel === 'CO' ? 'Circle 4' : activeLevel === 'SHO' ? 'Hazratganj PS' : 'SI K. Singh', score: 88, cases: 512, trend: 'up' },
    { rank: 3, name: activeLevel === 'HQ' ? '-' : activeLevel === 'Zone' ? 'Meerut Zone' : activeLevel === 'Range' ? 'Agra Range' : activeLevel === 'District' ? 'Ghaziabad' : activeLevel === 'CO' ? 'Circle 2' : activeLevel === 'SHO' ? 'Indirapuram PS' : 'Insp. V. Kumar', score: 85, cases: 380, trend: 'down' },
    { rank: 4, name: activeLevel === 'HQ' ? '-' : activeLevel === 'Zone' ? 'Varanasi Zone' : activeLevel === 'Range' ? 'Meerut Range' : activeLevel === 'District' ? 'Kanpur Nagar' : activeLevel === 'CO' ? 'Circle 3' : activeLevel === 'SHO' ? 'Cantonment PS' : 'SI M. Ali', score: 79, cases: 425, trend: 'up' },
    { rank: 5, name: activeLevel === 'HQ' ? '-' : activeLevel === 'Zone' ? 'Gorakhpur Zone' : activeLevel === 'Range' ? 'Gorakhpur Range' : activeLevel === 'District' ? 'Varanasi' : activeLevel === 'CO' ? 'Circle 5' : activeLevel === 'SHO' ? 'Cantt PS' : 'Insp. S. Verma', score: 72, cases: 290, trend: 'down' },
  ].filter(item => item.name !== '-');

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h2 className="analytics-title">Investigation Performance</h2>
        <p className="analytics-subtitle">Hierarchical tracking of case resolution and AI utilization</p>
      </div>

      {/* Hierarchical Navigation */}
      <div className="hierarchy-nav-container">
        <div className="hierarchy-nav">
          {levels.map((level) => (
            <button
              key={level.id}
              className={`hierarchy-tab ${activeLevel === level.id ? 'active' : ''}`}
              onClick={() => setActiveLevel(level.id)}
            >
              {level.label}
            </button>
          ))}
        </div>
      </div>

      <div className="selected-level-indicator">
        Viewing Data For: <span className="highlight-level">{levels.find(l => l.id === activeLevel)?.label}</span>
      </div>

      {/* Performance KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon resolution"><ShieldCheck size={24} /></div>
          <div className="kpi-info">
            <p className="kpi-label">Resolution Rate</p>
            <h3 className="kpi-value">{mockMetrics.resolutionRate}</h3>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon time"><Clock size={24} /></div>
          <div className="kpi-info">
            <p className="kpi-label">Avg. Investigation Time</p>
            <h3 className="kpi-value">{mockMetrics.avgTime}</h3>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon pending"><FileWarning size={24} /></div>
          <div className="kpi-info">
            <p className="kpi-label">Pending Files</p>
            <h3 className="kpi-value">{mockMetrics.pendingCases}</h3>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon ai"><Bot size={24} /></div>
          <div className="kpi-info">
            <p className="kpi-label">AI Utilization Score</p>
            <h3 className="kpi-value">{mockMetrics.aiScore}</h3>
          </div>
        </div>
      </div>

      {/* Leaderboard Section */}
      <div className="leaderboard-panel">
        <div className="leaderboard-header">
          <h3>Top Performers ({activeLevel})</h3>
          <div className="search-bar">
            <Search size={16} />
            <input type="text" placeholder={`Search ${activeLevel}...`} />
          </div>
        </div>
        
        <div className="table-responsive">
          <table className="performance-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Entity Name</th>
                <th>Total Cases</th>
                <th>Performance Score</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {mockLeaderboard.map((row) => (
                <tr key={row.rank}>
                  <td>
                    <span className={`rank-badge rank-${row.rank}`}>{row.rank}</span>
                  </td>
                  <td className="entity-name">{row.name}</td>
                  <td>{row.cases}</td>
                  <td>
                    <div className="score-cell">
                      <div className="score-bar-bg">
                        <div className="score-bar-fill" style={{ width: `${row.score}%`, background: row.score > 80 ? '#10b981' : row.score > 75 ? '#f59e0b' : '#ef4444' }}></div>
                      </div>
                      <span>{row.score}/100</span>
                    </div>
                  </td>
                  <td>
                    {row.trend === 'up' ? (
                      <span className="trend-up"><ArrowUpRight size={18} /> Improved</span>
                    ) : (
                      <span className="trend-down"><ArrowDownRight size={18} /> Declined</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
