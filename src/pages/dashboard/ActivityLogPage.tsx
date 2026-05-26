import React from 'react';
import { Terminal } from 'lucide-react';

export const ActivityLogPage: React.FC = () => {
  const logs = [
    { id: 1, time: '2026-05-26 14:23', user: 'Dr. John Doe', action: 'CREATE', module: 'medical-records', desc: 'Menambahkan rekam medis baru untuk Pasien Luna (ID #101)' },
    { id: 2, time: '2026-05-26 11:10', user: 'Siska Amelia', action: 'UPDATE', module: 'queue', desc: 'Mengubah status antrian Q-20260526-002 menjadi IN PROGRESS' },
    { id: 3, time: '2026-05-26 09:15', user: 'System', action: 'SYSTEM', module: 'subscription', desc: 'Mengaktifkan subscription paket PRO berdasarkan bukti transfer valid' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Audit Trail / Activity Log</h1>
        <p className="text-slate-500 text-sm">Pencatatan transparan semua aktivitas perubahan data oleh staf klinik untuk meminimalisir kesalahan.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl p-6 font-mono text-xs text-slate-300 space-y-4">
        <div className="flex items-center gap-2 text-teal-400 border-b border-slate-800 pb-3 mb-2 font-bold uppercase tracking-wider">
          <Terminal className="w-4 h-4" /> audit-trail.log
        </div>
        <div className="space-y-3">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-4 items-start leading-relaxed">
              <span className="text-slate-500 shrink-0">[{log.time}]</span>
              <span className="text-teal-500 shrink-0 font-bold">{log.action}</span>
              <span className="text-slate-400 shrink-0">[{log.module}]</span>
              <span className="text-slate-200">{log.desc} by <strong className="text-white">{log.user}</strong></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
