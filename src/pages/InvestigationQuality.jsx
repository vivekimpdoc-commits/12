import React from 'react';
import { AlertTriangle, EyeOff, ShieldX, FileMinus, FlaskConical, VideoOff, HardDrive } from 'lucide-react';
import './InvestigationQuality.css';

export default function InvestigationQuality() {
  const totalFlaggedCases = 342;

  const flaws = [
    { id: 'witness', title: 'Missing Witness', count: 86, icon: EyeOff, color: '#f59e0b', desc: 'Key witness statements under section 161 CrPC not recorded.' },
    { id: 'evidence', title: 'Weak Evidence', count: 124, icon: ShieldX, color: '#ef4444', desc: 'Chain of custody broken or insufficient corroboration.' },
    { id: 'annexure', title: 'Missing Annexure', count: 45, icon: FileMinus, color: '#f97316', desc: 'Incomplete case diaries, FIR copies, or medical reports.' },
    { id: 'fsl', title: 'Missing FSL', count: 112, icon: FlaskConical, color: '#ef4444', desc: 'Forensic Science Laboratory reports pending or not filed.' },
    { id: 'cctv', title: 'Missing CCTV', count: 67, icon: VideoOff, color: '#f59e0b', desc: 'Video footage mentioned in FIR but not attached to case file.' },
    { id: 'digital', title: 'Missing Digital Evidence', count: 93, icon: HardDrive, color: '#f97316', desc: 'CDRs, tower dumps, or electronic evidence not seized properly.' },
  ];

  return (
    <div className="quality-container">
      <div className="quality-header">
        <h2 className="quality-title">Investigation Quality Control</h2>
        <p className="quality-subtitle">AI-driven deficiency detection and flaw analysis</p>
      </div>

      {/* Deficiencies Overview Panel */}
      <div className="deficiency-overview">
        <div className="deficiency-icon-bg">
          <AlertTriangle size={40} color="#ef4444" />
        </div>
        <div className="deficiency-text">
          <h3>{totalFlaggedCases} Cases Flagged for Quality Issues</h3>
          <p>The AI system has detected critical flaws in the active case files listed below. Immediate corrective action is recommended to prevent acquittal.</p>
        </div>
        <button className="export-report-btn">Generate HQ Report</button>
      </div>

      <h3 className="section-heading">Categorized Flaws</h3>

      {/* Flaws Grid */}
      <div className="flaws-grid">
        {flaws.map((flaw) => (
          <div key={flaw.id} className="flaw-card">
            <div className="flaw-card-header">
              <div className="flaw-icon-wrapper" style={{ backgroundColor: `${flaw.color}15` }}>
                <flaw.icon size={28} color={flaw.color} />
              </div>
              <div className="flaw-count" style={{ color: flaw.color }}>
                {flaw.count} <span className="flaw-count-label">Cases</span>
              </div>
            </div>
            
            <div className="flaw-card-body">
              <h4 style={{ color: flaw.color }}>{flaw.title}</h4>
              <p>{flaw.desc}</p>
            </div>
            
            <div className="flaw-card-footer">
              <button className="view-cases-btn" style={{ borderColor: `${flaw.color}40`, color: flaw.color }}>
                Review Case Files
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
