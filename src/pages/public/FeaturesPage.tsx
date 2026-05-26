import React from 'react';

export const FeaturesPage: React.FC = () => {
  return (
    <div className="bg-slate-50 py-20">
      <div className="container mx-auto px-4 text-center max-w-3xl mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Fitur Utama DigiVet</h1>
        <p className="text-lg text-slate-600">Jelajahi berbagai modul andalan yang dirancang khusus untuk mempermudah operasional klinik hewan.</p>
      </div>

      <div className="container mx-auto px-4 max-w-5xl space-y-12">
        {[
          { title: '1. Manajemen Antrian Pasien', desc: 'Atur antrian pasien secara dinamis, filter berdasarkan dokter yang bertugas, perbarui status dari Waiting -> In Progress -> Done dalam hitungan detik.' },
          { title: '2. Rekam Medis (SOAP Notes)', desc: 'Dokter dapat memasukkan keluhan objektif & subjektif, diagnosis, resep obat dari apotek, rekomendasi diet, serta file rontgen atau hasil lab.' },
          { title: '3. Kasir Kas & Integrasi Apotek', desc: 'Sistem apotek mencatat SKU obat, harga beli/jual, kadaluarsa, serta level stok minimum. Ketika resep dibayar di kasir, stok obat otomatis terpotong!' },
          { title: '4. Multi-Tenant Isolasi Data', desc: 'Setiap klinik memiliki database dan ID klinik yang terisolasi dengan aman. Staf antar klinik tidak akan saling melihat data pasien masing-masing.' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start">
            <span className="bg-teal-600 text-white font-bold px-3 py-1.5 rounded-lg text-sm shrink-0">MODULE</span>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-950">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
