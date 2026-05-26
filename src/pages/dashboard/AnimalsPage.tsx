import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye } from 'lucide-react';

export const AnimalsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [animals] = useState([
    { id: 101, name: 'Luna', species: 'Cat', breed: 'Persian', gender: 'female', birth_date: '2024-02-12', owner_id: 201, owner_name: 'Budi Santoso', is_sterilized: true },
    { id: 102, name: 'Milo', species: 'Dog', breed: 'Golden Retriever', gender: 'male', birth_date: '2023-08-20', owner_id: 202, owner_name: 'Siti Rahma', is_sterilized: false },
    { id: 103, name: 'Kiko', species: 'Rabbit', breed: 'Angora', gender: 'male', birth_date: '2025-01-05', owner_id: 203, owner_name: 'Dewi Lestari', is_sterilized: false }
  ]);

  const filtered = animals.filter(a => 
    a.name.toLowerCase().includes(search.toLowerCase()) || 
    a.species.toLowerCase().includes(search.toLowerCase()) ||
    a.owner_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Database Hewan Pasien</h1>
          <p className="text-slate-500 text-sm">Kelola profil medis hewan terdaftar beserta relasi data pemilik.</p>
        </div>
        <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 transition cursor-pointer">
          <Plus className="w-4 h-4" /> Registrasi Hewan
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Cari berdasarkan nama hewan, jenis, atau pemilik..." 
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
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Nama Hewan</th>
              <th className="px-6 py-4">Jenis (Species)</th>
              <th className="px-6 py-4">Ras (Breed)</th>
              <th className="px-6 py-4">Pemilik</th>
              <th className="px-6 py-4">Steril</th>
              <th className="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-bold text-slate-400">#{a.id}</td>
                <td className="px-6 py-4 font-semibold text-slate-900">{a.name}</td>
                <td className="px-6 py-4 capitalize">{a.species}</td>
                <td className="px-6 py-4 text-slate-500">{a.breed}</td>
                <td className="px-6 py-4">
                  <Link to={`/dashboard/owners/${a.owner_id}`} className="font-medium text-teal-600 hover:underline">
                    {a.owner_name}
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    a.is_sterilized ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-slate-50 text-slate-500 border border-slate-200'
                  }`}>
                    {a.is_sterilized ? 'Sudah' : 'Belum'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link 
                    to={`/dashboard/animals/${a.id}`}
                    className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition"
                  >
                    <Eye className="w-3.5 h-3.5" /> Detail Medis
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
export const AnimalDetailPage: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold tracking-tight">Detail Rekam Medis Hewan</h1>
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <h2 className="text-xl font-bold">Nama Pasien: Luna</h2>
      <p className="text-slate-500 text-sm">Ras: Persian | Jenis: Kucing | Jenis Kelamin: Betina</p>
      <div className="border-t border-slate-100 pt-6">
        <h3 className="font-semibold mb-2">Riwayat Pemeriksaan SOAP</h3>
        <ul className="space-y-4">
          <li className="p-4 bg-slate-50 rounded-xl space-y-1">
            <span className="text-xs text-teal-600 font-bold uppercase">26 May 2026</span>
            <h4 className="font-bold text-slate-900">Diagnosis: Ringworm Infestation</h4>
            <p className="text-sm text-slate-600">S: Gatal di punggung bawah telinga. O: Lesi melingkar kemerahan, alopecia ringan. A: Microsporum canis infestation. P: Mandi antijamur ketokonazol seminggu 2x + salep miconazole.</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
);
