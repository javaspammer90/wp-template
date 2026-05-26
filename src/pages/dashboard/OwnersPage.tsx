import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Mail, Phone, MapPin } from 'lucide-react';

export const OwnersPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [owners] = useState([
    { id: 201, name: 'Budi Santoso', email: 'budi.santoso@gmail.com', phone: '081234567890', address: 'Jl. Merpati No. 12', city: 'Jakarta Selatan' },
    { id: 202, name: 'Siti Rahma', email: 'siti.rahma@yahoo.com', phone: '085698765432', address: 'Apartemen Green Bay Tower C', city: 'Jakarta Utara' },
    { id: 203, name: 'Dewi Lestari', email: 'dewi.lestari@outlook.com', phone: '087890123456', address: 'Perumahan Bukit Indah Blok D-4', city: 'Tangerang Selatan' }
  ]);

  const filtered = owners.filter(o => 
    o.name.toLowerCase().includes(search.toLowerCase()) || 
    o.email.toLowerCase().includes(search.toLowerCase()) ||
    o.phone.includes(search)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Database Pemilik Hewan</h1>
          <p className="text-slate-500 text-sm">Pencatatan data kontak klien pemilik hewan yang terdaftar di klinik Anda.</p>
        </div>
        <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 transition cursor-pointer">
          <Plus className="w-4 h-4" /> Registrasi Pemilik
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Cari berdasarkan nama, email, atau no. telp..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
              <th className="px-6 py-4">Nama Lengkap</th>
              <th className="px-6 py-4">Nomor HP</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Alamat</th>
              <th className="px-6 py-4">Kota</th>
              <th className="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-semibold text-slate-900">{o.name}</td>
                <td className="px-6 py-4">{o.phone}</td>
                <td className="px-6 py-4 text-slate-500">{o.email}</td>
                <td className="px-6 py-4 max-w-xs truncate text-slate-500">{o.address}</td>
                <td className="px-6 py-4 text-slate-500">{o.city}</td>
                <td className="px-6 py-4 text-right">
                  <Link 
                    to={`/dashboard/owners/${o.id}`}
                    className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition"
                  >
                    Profil
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const OwnerDetailPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Detail Pemilik</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-slate-950">Informasi Kontak</h3>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-center gap-2 font-medium text-slate-900 text-base">Budi Santoso</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-slate-400" /> 081234567890</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-slate-400" /> budi.santoso@gmail.com</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400" /> Jl. Merpati No. 12, Jakarta Selatan</li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm md:col-span-2 space-y-4">
          <h3 className="font-bold text-lg text-slate-950">Hewan Peliharaan</h3>
          <ul className="divide-y divide-slate-100">
            <li className="py-3 flex items-center justify-between text-sm">
              <div>
                <span className="font-semibold text-slate-900">Luna</span> (Kucing Persian, Betina)
              </div>
              <Link to="/dashboard/animals/101" className="text-teal-600 hover:underline">Lihat Detail Medis</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
