import React from 'react';
import { User, Shield, Key } from 'lucide-react';

export default function Profile() {
  return (
    <div style={{ width: '100%', padding: '2rem', color: 'white' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <User size={32} color="#3b82f6" />
        Admin Profile
      </h2>
      <div style={{
        background: 'rgba(255,255,255,0.05)',
        padding: '2rem',
        borderRadius: '1rem',
        border: '1px solid rgba(255,255,255,0.1)',
        maxWidth: '600px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%', background: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Shield size={40} color="#3b82f6" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>System Administrator</h3>
            <p style={{ color: '#94a3b8', margin: 0 }}>Command Center Access</p>
          </div>
        </div>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', color: '#64748b', marginBottom: '0.5rem' }}>Clearance Level</label>
          <div style={{ background: '#1e293b', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #334155' }}>
            Top Secret / Admin
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', color: '#64748b', marginBottom: '0.5rem' }}>Assigned Division</label>
          <div style={{ background: '#1e293b', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #334155' }}>
            UP Police AI Investigation Unit
          </div>
        </div>

        <button style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          background: '#3b82f6', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 'bold'
        }}>
          <Key size={18} /> Update Credentials
        </button>
      </div>
    </div>
  );
}
