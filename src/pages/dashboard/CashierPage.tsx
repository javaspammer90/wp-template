import React, { useState } from 'react';
import { Plus, CreditCard, ShoppingCart } from 'lucide-react';

export const CashierPage: React.FC = () => {
  const [cart, setCart] = useState<Array<{ id: number; name: string; price: number; qty: number }>>([
    { id: 401, name: 'Miconazole Salep 2%', price: 25000, qty: 1 },
    { id: 402, name: 'Ketoconazole Shampoo 100ml', price: 65000, qty: 1 }
  ]);

  const items = [
    { id: 401, name: 'Miconazole Salep 2%', price: 25000 },
    { id: 402, name: 'Ketoconazole Shampoo 100ml', price: 65000 },
    { id: 403, name: 'Amoxicillin 500mg Tablet', price: 2500 }
  ];

  const addToCart = (item: typeof items[0]) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const total = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Kasir & Transaksi</h1>
        <p className="text-slate-500 text-sm">Proses transaksi penjualan obat apotek, resep medis pasien, dan biaya jasa tindakan dokter.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Product Selector */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-lg text-slate-950">Daftar Produk & Layanan</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {items.map((item) => (
                <div key={item.id} className="p-4 border border-slate-100 hover:border-teal-500 hover:shadow-md rounded-xl transition bg-slate-50/50 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                    <div className="text-teal-600 font-semibold text-xs mt-1">Rp {item.price.toLocaleString('id-ID')}</div>
                  </div>
                  <button 
                    onClick={() => addToCart(item)}
                    className="bg-teal-600 hover:bg-teal-700 text-white p-2 rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Checkout / Cart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-[500px]">
          <div className="space-y-6 overflow-y-auto">
            <h3 className="font-bold text-lg text-slate-950 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-teal-600" />
              Keranjang Belanja
            </h3>
            {cart.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-sm">Keranjang kosong. Pilih produk di sebelah kiri.</div>
            ) : (
              <ul className="divide-y divide-slate-100 text-sm">
                {cart.map((item) => (
                  <li key={item.id} className="py-3 flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-slate-900">{item.name}</div>
                      <div className="text-xs text-slate-400">
                        {item.qty} x Rp {item.price.toLocaleString('id-ID')}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="font-bold text-slate-900">Rp {(item.price * item.qty).toLocaleString('id-ID')}</div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 text-xs font-bold px-1.5 cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-slate-100 pt-6 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-sm font-medium text-slate-500">Total Pembayaran</span>
              <span className="text-2xl font-extrabold text-teal-600">Rp {total.toLocaleString('id-ID')}</span>
            </div>
            <button className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition cursor-pointer">
              <CreditCard className="w-4 h-4" /> Proses Pembayaran (Cash/QRIS)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
