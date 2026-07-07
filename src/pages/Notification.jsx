import React from 'react';
import { Bell, AlertTriangle, Info, CheckCircle2 } from 'lucide-react';

export default function Notification() {
  const notifications = [
    { id: 1, type: 'alert', title: 'High Priority Alert', message: 'Anomalous activity detected in Sector 4 camera feeds.', time: '10 mins ago', icon: AlertTriangle, color: '#ef4444' },
    { id: 2, type: 'info', title: 'System Update', message: 'Predictive Intelligence model successfully updated to v2.4.', time: '1 hour ago', icon: Info, color: '#3b82f6' },
    { id: 3, type: 'success', title: 'Task Completed', message: 'Delay analysis report generated for current quarter.', time: '2 hours ago', icon: CheckCircle2, color: '#22c55e' }
  ];

  return (
    <div style={{ width: '100%', padding: '2rem', color: 'white' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Bell size={32} color="#eab308" />
        System Notifications
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '800px' }}>
        {notifications.map((notif) => (
          <div key={notif.id} style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '1.5rem',
            borderRadius: '0.75rem',
            borderLeft: `4px solid ${notif.color}`,
            display: 'flex',
            gap: '1rem',
            alignItems: 'flex-start'
          }}>
            <notif.icon size={24} color={notif.color} style={{ flexShrink: 0, marginTop: '0.25rem' }} />
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{notif.title}</h4>
                <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{notif.time}</span>
              </div>
              <p style={{ margin: 0, color: '#cbd5e1' }}>{notif.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
