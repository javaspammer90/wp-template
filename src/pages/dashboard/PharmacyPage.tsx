import React, { useState } from 'react';
import { Plus, Search, AlertTriangle } from 'lucide-react';

export const PharmacyPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [items] = useState([
    { id: 401, name: 'Miconazole Salep 2%', sku: 'OBT-MCZ-001', category: 'Obat Luar (Salep)', unit: 'Tube', stock: 12, stock_min: 5, buy_price: 15000, sell_price: 25000, expiry_date: '2027-12-15' },
    { id: 402, name: 'Ketoconazole Shampoo 100ml', sku: 'OBT-KTC-002', category: 'Sampo Medis', unit: 'Botol', stock: 3, stock_min: 5, buy_price: 45000, sell_price: 65000, expiry_date: '2028-04-10' },
    { id: 403, name: 'Amoxicillin 500mg (Antibiotik)', sku: 'OBT-AMX-003', category: 'Antibiotik Oral', unit: 'Tablet', stock: 150, stock_min: 50, buy_price: 1200, sell_price: 2500, expiry_date: '2027-08-20' }
  ]);

  const filtered = items.filter(i => 
    i.name.toLowerCase().includes(search.toLowerCase()) || 
    i.sku.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Apotek & Inventori Obat</h1>
          <p className="text-slate-500 text-sm">Kelola produk medis, level stok minimum alert, harga beli/jual, dan masa kadaluarsa.</p>
        </div>
        <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 transition cursor-pointer">
          <Plus className="w-4 h-4" /> Tambah Obat / Produk
        </button>
      </div>

      {/* Stock warning list */}
      <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-bold text-amber-800">Peringatan Kritis Stok Obat Menipis!</h4>
          <p className="text-xs text-amber-700 mt-1">Obat <strong>Ketoconazole Shampoo 100ml</strong> saat ini memiliki sisa stok 3 Botol (di bawah batas minimum 5 Botol). Segera lakukan pemesanan ulang ke supplier.</p>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Cari berdasarkan nama produk, SKU, atau kategori..." 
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
              <th className="px-6 py-4">SKU</th>
              <th className="px-6 py-4">Nama Produk</th>
              <th className="px-6 py-4">Kategori</th>
              <th className="px-6 py-4">Sisa Stok</th>
              <th className="px-6 py-4">Harga Beli</th>
              <th className="px-6 py-4">Harga Jual</th>
              <th className="px-6 py-4">Kadaluarsa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map((i) => (
              <tr key={i.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-mono text-slate-400 text-xs">{i.sku}</td>
                <td className="px-6 py-4 font-semibold text-slate-900">{i.name}</td>
                <td className="px-6 py-4 text-slate-500">{i.category}</td>
                <td className="px-6 py-4">
                  <span className={`font-bold px-2 py-0.5 rounded text-xs ${
                    i.stock <= i.stock_min ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {i.stock} {i.unit}
                  </span>
                </td>
                <td className="px-6 py-4">Rp {i.buy_price.toLocaleString('id-ID')}</td>
                <td className="px-6 py-4 font-bold text-slate-950">Rp {i.sell_price.toLocaleString('id-ID')}</td>
                <td className="px-6 py-4 text-slate-500">{i.expiry_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
