import React from 'react';
import { Award, Target, Clock, Scale, FileText, Fingerprint, CalendarCheck, Sparkles } from 'lucide-react';
import './AIInvestigation.css';

export default function AIInvestigation() {
  const aiScore = 850;
  const maxScore = 1000;
  
  const indices = [
    { id: 'quality', title: 'Quality Index', value: 88, icon: Target, color: '#3b82f6', desc: 'Thoroughness of evidence collection and SOP adherence.' },
    { id: 'delay', title: 'Delay Index', value: 92, icon: Clock, color: '#10b981', desc: 'Efficiency in avoiding procedural bottlenecks.' },
    { id: 'conviction', title: 'Conviction Support', value: 76, icon: Scale, color: '#f59e0b', desc: 'Probability of successful prosecution based on data.' },
    { id: 'chargesheet', title: 'ChargeSheet Score', value: 95, icon: FileText, color: '#8b5cf6', desc: 'Completeness and legal accuracy of final reports.' },
    { id: 'evidence', title: 'Evidence Score', value: 82, icon: Fingerprint, color: '#ec4899', desc: 'Strength and digital chain of custody integrity.' },
    { id: 'timeline', title: 'Timeline Score', value: 89, icon: CalendarCheck, color: '#06b6d4', desc: 'Strict adherence to statutory investigation deadlines.' },
  ];

  return (
    <div className="ai-score-container">
      <div className="ai-score-header">
        <h2 className="ai-score-title">AI Score Dashboard</h2>
        <p className="ai-score-subtitle">Comprehensive artificial intelligence evaluation of investigation quality</p>
      </div>

      {/* Main Scorecard */}
      <div className="main-scorecard">
        <div className="scorecard-left">
          <div className="scorecard-icon-bg">
            <Sparkles size={48} color="#60a5fa" />
          </div>
          <div className="scorecard-text">
            <h3>Overall System Intelligence</h3>
            <p>Statewide average computed across 1,492 active cases</p>
          </div>
        </div>
        
        <div className="scorecard-right">
          <div className="grade-box">
            <span className="grade-label">Performance Grade</span>
            <span className="grade-value">A+</span>
          </div>
          <div className="score-box">
            <span className="score-label">AI Score</span>
            <div className="score-value-container">
              <span className="score-value">{aiScore}</span>
              <span className="score-max">/{maxScore}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Indices Grid */}
      <div className="indices-grid">
        {indices.map((index) => (
          <div key={index.id} className="index-card">
            <div className="index-card-header">
              <div className="index-icon-wrapper" style={{ backgroundColor: `${index.color}20` }}>
                <index.icon size={24} color={index.color} />
              </div>
              <div className="index-value" style={{ color: index.color }}>
                {index.value}%
              </div>
            </div>
            <div className="index-card-body">
              <h4>{index.title}</h4>
              <p>{index.desc}</p>
            </div>
            <div className="index-progress-container">
              <div className="index-progress-bg">
                <div 
                  className="index-progress-fill" 
                  style={{ width: `${index.value}%`, backgroundColor: index.color }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
