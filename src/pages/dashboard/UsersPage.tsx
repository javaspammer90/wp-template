import React from 'react';
import { ShieldCheck, Plus } from 'lucide-react';

export const UsersPage: React.FC = () => {
  const staff = [
    { id: 1, name: 'Dr. John Doe', email: 'john.doe@digivet.com', role: 'Veterinarian (Dokter)' },
    { id: 2, name: 'Siska Amelia', email: 'siska@digivet.com', role: 'Cashier (Kasir)' },
    { id: 3, name: 'Rian Hidayat', email: 'rian@digivet.com', role: 'Staff Frontdesk' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Manajemen Pengguna Klinik</h1>
          <p className="text-slate-500 text-sm">Kelola akun staf, dokter hewan, kasir, dan berikan hak akses role capability.</p>
        </div>
        <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 transition cursor-pointer">
          <Plus className="w-4 h-4" /> Undang Staf Baru
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
              <th className="px-6 py-4">Nama Lengkap</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Akses Level (Role)</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {staff.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-semibold text-slate-900">{s.name}</td>
                <td className="px-6 py-4 text-slate-500">{s.email}</td>
                <td className="px-6 py-4">
                  <span className="bg-teal-50 text-teal-700 text-xs font-bold px-2.5 py-1 rounded-full border border-teal-100 flex items-center gap-1.5 w-max">
                    <ShieldCheck className="w-3.5 h-3.5" /> {s.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-green-600 font-semibold text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Aktif
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
