import React, { useState } from 'react';
import { Layers, ShieldCheck, Upload, AlertCircle } from 'lucide-react';

export const SubscriptionPage: React.FC = () => {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [paymentProof, setPaymentProof] = useState<File | null>(null);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Status Subscription Klinik</h1>
          <p className="text-slate-500 text-sm">Kelola status langganan SaaS, kuota penggunaan hewan pasien, dan upgrade fitur.</p>
        </div>
        <button 
          onClick={() => setShowUpgradeModal(true)}
          className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 transition cursor-pointer"
        >
          <Layers className="w-4 h-4" /> Upgrade Paket
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm md:col-span-2 space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-teal-50 text-teal-600 rounded-xl border border-teal-100">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Paket Aktif</span>
              <h3 className="font-extrabold text-xl text-slate-900">PRO PLAN (Bulanan)</h3>
              <p className="text-sm text-slate-500 mt-1">Berlangganan bulanan aktif sampai <strong>26 June 2026</strong>. Tagihan berikutnya akan terbit otomatis.</p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Penggunaan Kuota Limit</h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1 text-slate-600">
                  <span>Hewan Pasien Terdaftar</span>
                  <span>102 / &infin; Unlimited</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-500 h-full w-[25%] rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1 text-slate-600">
                  <span>Staf Klinik Terdaftar</span>
                  <span>3 / 10 Pengguna</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-500 h-full w-[30%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-slate-500 uppercase tracking-wider">Rekening Tujuan Transfer</h4>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2 text-xs">
              <div>
                <span className="text-slate-400 block">Bank Mandiri (Syariah)</span>
                <strong className="text-slate-900 text-sm">900-12-887766-55</strong>
                <span className="text-slate-500 block">a.n PT DigiVet Medika Nusantara</span>
              </div>
              <div className="border-t border-slate-200/60 pt-2 mt-2">
                <span className="text-slate-400 block font-medium">Nominal Perpanjangan</span>
                <strong className="text-teal-600 text-sm">Rp 350.000 / bln</strong>
              </div>
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl flex gap-2 text-xs text-amber-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            Apabila sudah transfer, segera upload bukti pembayaran agar diverifikasi admin WP.
          </div>
        </div>
      </div>

      {/* Upgrade / Proof Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 space-y-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Kirim Bukti Pembayaran</h3>
              <button onClick={() => setShowUpgradeModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">✕</button>
            </div>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-200 hover:border-teal-500 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition">
                <Upload className="w-8 h-8 text-slate-400 mb-3" />
                <span className="text-xs text-slate-600 font-semibold mb-1">Upload Bukti Transfer Bank</span>
                <span className="text-[10px] text-slate-400">Format file: JPG, PNG, PDF (Maks. 2MB)</span>
                <input 
                  type="file" 
                  className="hidden" 
                  onChange={(e) => {
                    if (e.target.files?.[0]) setPaymentProof(e.target.files[0]);
                  }} 
                />
              </div>
              {paymentProof && (
                <div className="text-xs text-green-600 font-bold bg-green-50 p-2 rounded-lg text-center">
                  File terpilih: {paymentProof.name}
                </div>
              )}
              <button 
                onClick={() => {
                  alert('Bukti pembayaran berhasil dikirim untuk review!');
                  setShowUpgradeModal(false);
                }} 
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl text-sm transition shadow-lg shadow-teal-600/10 cursor-pointer"
              >
                Submit Verifikasi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
