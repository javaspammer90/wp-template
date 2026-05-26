import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, FileText } from 'lucide-react';

export const MedicalRecordsPage: React.FC = () => {
  const records = [
    { id: 301, date: '2026-05-26', animal_name: 'Luna', owner_name: 'Budi Santoso', diagnosis: 'Ringworm Infestation', vet_name: 'Dr. John Doe' },
    { id: 302, date: '2026-05-25', animal_name: 'Milo', owner_name: 'Siti Rahma', diagnosis: 'Mild Gastrointestinal Upset', vet_name: 'Dr. John Doe' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Rekam Medis (SOAP Notes)</h1>
        <p className="text-slate-500 text-sm">Riwayat diagnosa klinis, terapi, tindakan, resep obat apotek, dan kontrol kontrol pasien.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
              <th className="px-6 py-4">Tanggal</th>
              <th className="px-6 py-4">Pasien & Pemilik</th>
              <th className="px-6 py-4">Diagnosis Utama</th>
              <th className="px-6 py-4">Dokter Pemeriksa</th>
              <th className="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {records.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-medium text-slate-500">{r.date}</td>
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-900">{r.animal_name}</div>
                  <div className="text-xs text-slate-400">Pemilik: {r.owner_name}</div>
                </td>
                <td className="px-6 py-4 font-semibold text-teal-700">{r.diagnosis}</td>
                <td className="px-6 py-4 text-slate-600">{r.vet_name}</td>
                <td className="px-6 py-4 text-right">
                  <Link 
                    to={`/dashboard/medical-records/${r.id}`}
                    className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition"
                  >
                    <Eye className="w-3.5 h-3.5" /> Lihat Detail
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

export const MedicalRecordDetailPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Detail Rekam Medis</h1>
          <p className="text-slate-500 text-sm">Pencatatan klinis detail oleh Dokter Hewan Pemeriksa.</p>
        </div>
        <button className="border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 transition cursor-pointer">
          <FileText className="w-4 h-4" /> Cetak SOAP
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm pb-6 border-b border-slate-100">
          <div>
            <div className="text-xs text-slate-400 font-semibold uppercase">Nama Pasien</div>
            <div className="font-bold text-slate-900 text-base">Luna</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-semibold uppercase">Pemilik</div>
            <div className="font-semibold text-slate-900">Budi Santoso</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-semibold uppercase">Tanggal Pemeriksaan</div>
            <div className="font-medium text-slate-900">26 May 2026</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-semibold uppercase">Dokter Hewan</div>
            <div className="font-semibold text-slate-900">Dr. John Doe</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <div className="text-xs text-slate-500 font-semibold">Berat Tubuh</div>
            <div className="font-bold text-slate-900">4.2 Kg</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Suhu Tubuh</div>
            <div className="font-bold text-slate-900">38.7 &deg;C</div>
          </div>
        </div>

        <div className="space-y-6">
          {[
            { section: 'Subjective (S)', text: 'Kucing Luna mengalami gatal intensif di belakang telinga dan punggung bawah selama 5 hari terakhir. Mulai ada pembentukan kebotakan melingkar.' },
            { section: 'Objective (O)', text: 'Lesi melingkar eritema diameter 2cm di punggung, alopecia (+), sisik halus kekuningan (+). Lampu wood menunjukkan fluoresensi kehijauan samar.' },
            { section: 'Assessment (A)', text: 'Infeksi dermatofitosis (Ringworm) tipe Microsporum canis infestation.' },
            { section: 'Plan (P)', text: 'Terapi salep Miconazole 2% dioles 2x sehari pada lesi setelah dibersihkan. Mandikan sampo ketokonazol 2% seminggu 2x. Batasi kontak langsung dengan hewan lain.' }
          ].map((soap, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="text-sm font-bold text-teal-600 uppercase tracking-wide">{soap.section}</h3>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50/50 p-4 rounded-xl border border-slate-150">{soap.text}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 pt-6">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Resep Obat Apotek</h3>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-slate-400 text-xs font-semibold uppercase">
                <th className="pb-2">Nama Obat</th>
                <th className="pb-2">Qty</th>
                <th className="pb-2">Dosis & Aturan</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2 font-semibold">Miconazole Salep 2% (15g Tube)</td>
                <td className="py-2">1 Pcs</td>
                <td className="py-2 text-slate-600">Oles tipis pada area lesi 2x sehari setelah dibersihkan.</td>
              </tr>
              <tr>
                <td className="py-2 font-semibold">Ketoconazole Shampoo 100ml</td>
                <td className="py-2">1 Botol</td>
                <td className="py-2 text-slate-600">Mandikan seminggu 2x. Diamkan sampo 10 menit sebelum dibilas.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
