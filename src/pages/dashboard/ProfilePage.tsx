import React from 'react';
import { useAuth } from '../../hooks/useAuth';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Profil Saya</h1>
        <p className="text-slate-500 text-sm">Kelola informasi pribadi, ubah nama tampilan dan alamat email korespondensi Anda.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-2xl">
            {user?.display_name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-900">{user?.display_name || 'User'}</h3>
            <p className="text-sm text-slate-400 capitalize">{user?.roles[0] || 'Staff'}</p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6 space-y-4">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Email Terdaftar</span>
            <span className="text-sm font-semibold text-slate-900">{user?.user_email || 'email@example.com'}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">ID Pengguna</span>
            <span className="text-sm font-semibold text-slate-900"># {user?.ID || 1}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
