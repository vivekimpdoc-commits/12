import React from 'react';
import { Activity, Clock, Scale, Gavel, ShieldAlert, AlertTriangle } from 'lucide-react';
import './PredictiveIntelligence.css';

export default function PredictiveIntelligence() {
  const predictions = [
    { id: 'delay', title: 'Delay Prediction', risk: '84%', level: 'High Risk', icon: Clock, color: '#ef4444', desc: 'Probability of missing the 90-day charge sheet deadline based on current velocity.' },
    { id: 'acquittal', title: 'Acquittal Risk', risk: '62%', level: 'Moderate', icon: Scale, color: '#f59e0b', desc: 'Likelihood of suspects walking free due to historical precedent and current case flaws.' },
    { id: 'weak-evidence', title: 'Weak Evidence Risk', risk: '78%', level: 'High Risk', icon: ShieldAlert, color: '#ef4444', desc: 'Probability of core evidence being dismissed during cross-examination.' },
    { id: 'court', title: 'Court Objection Risk', risk: '45%', level: 'Low Risk', icon: Gavel, color: '#10b981', desc: 'Predicts procedural errors that defense counsel will exploit during trial.' },
  ];

  const watchlist = [
    { fir: 'FIR #402/2026', ps: 'Hazratganj', officer: 'Insp. D. Yadav', riskType: 'Delay Prediction', probability: '92%', status: 'Critical' },
    { fir: 'FIR #118/2026', ps: 'Gomti Nagar', officer: 'SI M. Ali', riskType: 'Acquittal Risk', probability: '85%', status: 'Critical' },
    { fir: 'FIR #904/2026', ps: 'Cantonment', officer: 'SI K. Singh', riskType: 'Weak Evidence', probability: '76%', status: 'Warning' },
    { fir: 'FIR #221/2026', ps: 'Indirapuram', officer: 'Insp. R. Sharma', riskType: 'Court Objection', probability: '68%', status: 'Warning' },
  ];

  return (
    <div className="predictive-container">
      <div className="predictive-header">
        <h2 className="predictive-title">Predictive Intelligence</h2>
        <p className="predictive-subtitle">AI-driven early warning system forecasting investigation failures</p>
      </div>

      <div className="pulse-alert-bar">
        <Activity className="pulse-icon" size={20} />
        <span>System is actively forecasting risks across 1,492 live case files.</span>
      </div>

      {/* Risk Forecasting Grid */}
      <div className="risk-grid">
        {predictions.map((item) => (
          <div key={item.id} className={`risk-card ${item.level === 'High Risk' ? 'high-risk-bg' : ''}`}>
            <div className="risk-card-header">
              <div className="risk-icon" style={{ color: item.color, background: `${item.color}15` }}>
                <item.icon size={28} />
              </div>
              <div className="risk-badge" style={{ color: item.color, borderColor: item.color }}>
                {item.level}
              </div>
            </div>
            
            <div className="risk-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>

            <div className="risk-gauge-container">
              <div className="gauge-circle" style={{ borderColor: `${item.color}40` }}>
                <div className="gauge-value" style={{ color: item.color }}>{item.risk}</div>
                <div className="gauge-label">Probability</div>
              </div>
              {item.level === 'High Risk' && (
                <div className="radar-sweep" style={{ background: `linear-gradient(90deg, transparent, ${item.color}40)` }}></div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* High Risk Watchlist */}
      <div className="watchlist-panel">
        <div className="watchlist-header">
          <AlertTriangle size={24} color="#ef4444" />
          <h3>High Risk Watchlist</h3>
          <span className="watchlist-count">{watchlist.length} Cases Require Intervention</span>
        </div>
        
        <div className="table-responsive">
          <table className="watchlist-table">
            <thead>
              <tr>
                <th>FIR Number</th>
                <th>Police Station</th>
                <th>IO Assigned</th>
                <th>Predicted Risk</th>
                <th>Probability</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {watchlist.map((row, index) => (
                <tr key={index} className={row.status === 'Critical' ? 'critical-row' : ''}>
                  <td className="fir-col">{row.fir}</td>
                  <td>{row.ps}</td>
                  <td>{row.officer}</td>
                  <td>
                    <span className={`risk-type-pill ${row.riskType.toLowerCase().replace(' ', '-')}`}>
                      {row.riskType}
                    </span>
                  </td>
                  <td className="probability-col" style={{ color: parseInt(row.probability) > 80 ? '#ef4444' : '#f59e0b' }}>
                    {row.probability}
                  </td>
                  <td>
                    <button className="intervene-btn">Intervene</button>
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
