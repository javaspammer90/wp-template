import React, { useState } from 'react';
import { Save } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [clinicName, setClinicName] = useState('Klinik Husada Utama');
  const [clinicEmail, setClinicEmail] = useState('contact@husadautama.com');
  const [clinicPhone, setClinicPhone] = useState('021-99887766');
  const [clinicAddress, setClinicAddress] = useState('Jl. Raya Boulevard Barat No. 88, Kelapa Gading');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Pengaturan klinik berhasil diperbarui secara lokal!');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Pengaturan Klinik</h1>
        <p className="text-slate-500 text-sm">Kelola identitas utama klinik, jam operasional, email korespondensi, dan no. telepon.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase">Nama Klinik</label>
            <input 
              type="text" 
              value={clinicName} 
              onChange={(e) => setClinicName(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500" 
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Email Klinik</label>
              <input 
                type="email" 
                value={clinicEmail} 
                onChange={(e) => setClinicEmail(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500" 
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Telepon Klinik</label>
              <input 
                type="text" 
                value={clinicPhone} 
                onChange={(e) => setClinicPhone(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500" 
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase">Alamat Lengkap</label>
            <textarea 
              value={clinicAddress} 
              onChange={(e) => setClinicAddress(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm h-24 focus:outline-none focus:border-teal-500" 
              required
            />
          </div>
          <button 
            type="submit" 
            className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 transition cursor-pointer"
          >
            <Save className="w-4 h-4" /> Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  );
};
