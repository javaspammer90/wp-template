import React, { useState, useEffect } from 'react';
import { request } from '../../lib/api';
import type { Package } from '../../types';

export const PricingPage: React.FC = () => {
  const [packages, setPackages] = useState<Package[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const data = await request<Package[]>('/husada/v1/packages');
        setPackages(data);
      } catch {
        // Fallback pricing packages
        setPackages([
          { id: 1, name: 'Basic', duration: 'monthly', price: 150000, max_animals: 100, max_users: 3, features: ['Antrian Pasien', 'Rekam Medis', 'Stok Apotek Basic'] },
          { id: 2, name: 'Pro (Rekomendasi)', duration: 'monthly', price: 350000, max_animals: -1, max_users: 10, features: ['Semua Fitur Basic', 'Integrasi Stok Kasir', 'Multi-user & Role Access', 'Laporan Keuangan'] },
          { id: 3, name: 'Enterprise', duration: 'yearly', price: 3500000, max_animals: -1, max_users: -1, features: ['Semua Fitur Pro', 'Dedicated Support 24/7', 'Prioritas Fitur Custom'] }
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPackages();
  }, []);

  return (
    <div className="bg-slate-50 py-20">
      <div className="container mx-auto px-4 text-center max-w-3xl mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Pilih Paket Terbaik untuk Klinik Anda</h1>
        <p className="text-lg text-slate-600">Sederhanakan manajemen operasional sekarang. Berlangganan fleksibel tanpa komitmen jangka panjang.</p>
      </div>

      <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {isLoading ? (
          <div className="col-span-3 text-center py-10 text-slate-500">Loading paket subscription...</div>
        ) : (
          packages.map((pkg) => (
            <div key={pkg.id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-teal-500 hover:shadow-xl transition-all relative overflow-hidden">
              {pkg.id === 2 && (
                <div className="absolute top-0 right-0 bg-teal-600 text-white text-xs font-bold uppercase py-1 px-4 rounded-bl-lg">
                  Terpopuler
                </div>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-slate-950">
                      Rp {pkg.price.toLocaleString('id-ID')}
                    </span>
                    <span className="text-slate-500 text-sm">/{pkg.duration}</span>
                  </div>
                </div>
                <div className="border-t border-slate-100 pt-6">
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-4">Fitur Terdaftar</div>
                  <ul className="space-y-3">
                    <li className="text-sm text-slate-600 flex items-center gap-2">
                      <span className="text-teal-600 font-bold">✔</span> {pkg.max_animals === -1 ? 'Unlimited' : `${pkg.max_animals} Pasien Hewan`}
                    </li>
                    <li className="text-sm text-slate-600 flex items-center gap-2">
                      <span className="text-teal-600 font-bold">✔</span> {pkg.max_users === -1 ? 'Unlimited' : `${pkg.max_users} Pengguna Staf`}
                    </li>
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                        <span className="text-teal-600 font-bold">✔</span> {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-8 pt-4">
                <a href="/wp-login.php?action=register" className={`w-full block text-center py-3 rounded-xl font-semibold transition-all ${
                  pkg.id === 2
                    ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-md shadow-teal-600/10'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}>
                  Pilih {pkg.name}
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
