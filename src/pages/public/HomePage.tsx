import React from 'react';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 max-w-xl">
            <span className="text-teal-600 font-semibold tracking-wider uppercase text-sm bg-teal-50 px-3 py-1.5 rounded-full">
              SaaS Klinik Hewan Modern
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Manajemen Klinik Hewan Jadi Lebih Efisien
            </h1>
            <p className="text-lg text-slate-600">
              Urus rekam medis, antrian pasien hari ini, kasir, apotek, dan inventori dalam satu platform cloud yang andal.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/pricing" className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-teal-600/20 transition-all">
                Coba Gratis Sekarang
              </Link>
              <Link to="/features" className="bg-white hover:bg-slate-50 text-slate-700 font-semibold px-8 py-3.5 rounded-xl border border-slate-200 transition-all">
                Lihat Fitur Lengkap
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="w-full max-w-md aspect-video bg-teal-600 rounded-3xl shadow-2xl flex items-center justify-center text-white font-bold text-2xl">
              [ DigiVet App Dashboard Mockup ]
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-3xl space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Modul Terintegrasi untuk Klinik Anda</h2>
          <p className="text-slate-600">Semua yang Anda butuhkan untuk mengelola klinik hewan, dokter, staf kasir, dan inventori apotek.</p>
        </div>
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Antrian Realtime', desc: 'Kelola alur antrian pasien secara realtime dengan pembagian jadwal dokter hewan yang jelas.' },
            { title: 'Rekam Medis (SOAP)', desc: 'Pencatatan klinis SOAP (Subjective, Objective, Assessment, Plan) lengkap dengan riwayat kontrol hewan.' },
            { title: 'Kasir & Apotek', desc: 'Stok obat otomatis berkurang saat resep kasir terbayar. Mendukung pembayaran QRIS & Transfer.' }
          ].map((feat, idx) => (
            <div key={idx} className="p-8 border border-slate-100 rounded-2xl hover:border-teal-500/20 hover:shadow-xl hover:shadow-slate-100 transition-all bg-slate-50/50">
              <div className="w-12 h-12 bg-teal-600/10 text-teal-600 font-bold rounded-xl flex items-center justify-center mb-6 text-lg">0{idx+1}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feat.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
