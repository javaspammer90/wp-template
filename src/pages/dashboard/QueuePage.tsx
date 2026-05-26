import React, { useState, useEffect } from 'react';
import { request } from '../../lib/api';
import type { Queue } from '../../types';
import { Plus, Check, X, RefreshCw } from 'lucide-react';

export const QueuePage: React.FC = () => {
  const [queues, setQueues] = useState<Queue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [animalId, setAnimalId] = useState('');
  const [serviceType, setServiceType] = useState('General Checkup');
  const [notes, setNotes] = useState('');

  const fetchQueues = async () => {
    setIsLoading(true);
    try {
      const data = await request<Queue[]>('/husada/v1/queue/today');
      setQueues(data);
    } catch {
      // Mock data fallback for development/demo
      setQueues([
        { id: 1, queue_code: 'Q-20260526-001', animal_id: 101, animal_name: 'Luna', owner_id: 201, owner_name: 'Budi Santoso', status: 'waiting', queue_date: '2026-05-26', queue_number: 1, veterinarian_id: 1, service_type: 'Vaksin Tahunan', notes: 'Keluhan agak lemas pasca vaksin sebelumnya', clinic_id: 1 },
        { id: 2, queue_code: 'Q-20260526-002', animal_id: 102, animal_name: 'Milo', owner_id: 202, owner_name: 'Siti Rahma', status: 'in_progress', queue_date: '2026-05-26', queue_number: 2, veterinarian_id: 1, service_type: 'Operasi Steril', notes: 'Puasa sejak semalam jam 10', clinic_id: 1 }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQueues();
  }, []);

  const handleUpdateStatus = async (id: number, status: Queue['status']) => {
    try {
      await request(`/husada/v1/queue/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      });
      fetchQueues();
    } catch {
      // Offline fallback
      setQueues(prev => prev.map(q => q.id === id ? { ...q, status } : q));
    }
  };

  const handleAddQueue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!animalId) return;

    try {
      await request('/husada/v1/queue/today', {
        method: 'POST',
        body: JSON.stringify({
          animal_id: parseInt(animalId),
          service_type: serviceType,
          notes: notes,
          veterinarian_id: 1
        })
      });
      setShowAddModal(false);
      setAnimalId('');
      setNotes('');
      fetchQueues();
    } catch {
      // Offline fallback addition
      const newQ: Queue = {
        id: Date.now(),
        queue_code: `Q-20260526-00${queues.length + 1}`,
        animal_id: parseInt(animalId),
        animal_name: `Hewan ID ${animalId}`,
        owner_name: 'Pemilik Terdaftar',
        status: 'waiting',
        queue_date: '2026-05-26',
        queue_number: queues.length + 1,
        veterinarian_id: 1,
        service_type: serviceType,
        notes: notes,
        clinic_id: 1
      };
      setQueues(prev => [...prev, newQ]);
      setShowAddModal(false);
      setAnimalId('');
      setNotes('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Antrian Hari Ini</h1>
          <p className="text-slate-500 text-sm">Kelola status pemeriksaan pasien dan antrian klinik secara realtime.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={fetchQueues}
            className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Tambah Antrian
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-20 text-slate-500">Memuat antrian hari ini...</div>
      ) : queues.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-20 text-center text-slate-500">
          Belum ada antrian yang terdaftar untuk hari ini.
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                <th className="px-6 py-4">No. Urut</th>
                <th className="px-6 py-4">Kode</th>
                <th className="px-6 py-4">Pasien & Pemilik</th>
                <th className="px-6 py-4">Layanan</th>
                <th className="px-6 py-4">Keluhan</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {queues.map((q) => (
                <tr key={q.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 font-bold text-slate-900">#{q.queue_number}</td>
                  <td className="px-6 py-4 font-semibold text-teal-600">{q.queue_code}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">{q.animal_name}</div>
                    <div className="text-xs text-slate-400">Pemilik: {q.owner_name}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-teal-50 text-teal-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-teal-100">
                      {q.service_type}
                    </span>
                  </td>
                  <td className="px-6 py-4 max-w-xs truncate text-slate-500">{q.notes || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold uppercase px-2.5 py-1 rounded-full border ${
                      q.status === 'waiting' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                      q.status === 'in_progress' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                      q.status === 'done' ? 'bg-green-50 text-green-700 border-green-100' :
                      'bg-slate-50 text-slate-500 border-slate-200'
                    }`}>
                      {q.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {q.status === 'waiting' && (
                        <button 
                          onClick={() => handleUpdateStatus(q.id, 'in_progress')}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer"
                        >
                          Mulai Periksa
                        </button>
                      )}
                      {q.status === 'in_progress' && (
                        <button 
                          onClick={() => handleUpdateStatus(q.id, 'done')}
                          className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" /> Selesai
                        </button>
                      )}
                      {q.status !== 'done' && q.status !== 'cancelled' && (
                        <button 
                          onClick={() => handleUpdateStatus(q.id, 'cancelled')}
                          className="border border-red-200 hover:bg-red-50 text-red-600 p-1.5 rounded-lg cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Antrian Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 space-y-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Tambah Antrian Pasien</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddQueue} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Pilih Hewan (ID)</label>
                <input 
                  type="number" 
                  value={animalId} 
                  onChange={(e) => setAnimalId(e.target.value)}
                  placeholder="Contoh: 101"
                  required 
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Jenis Layanan</label>
                <select 
                  value={serviceType} 
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                >
                  <option value="General Checkup">Pemeriksaan Umum (General)</option>
                  <option value="Vaksinasi">Vaksinasi & Imunisasi</option>
                  <option value="Operasi & Steril">Operasi, Bedah & Sterilisasi</option>
                  <option value="Dental Care">Gigi & Mulut (Dental)</option>
                  <option value="Grooming Medis">Grooming & Sanitasi</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Catatan / Keluhan Awal</label>
                <textarea 
                  value={notes} 
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tulis keluhan utama yang dialami hewan..."
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm h-24 focus:outline-none focus:border-teal-500"
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl text-sm transition shadow-lg shadow-teal-600/10 cursor-pointer"
              >
                Masukkan Antrian
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
