import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export const PublicLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-teal-600">
            <span className="bg-teal-600 text-white p-1.5 rounded-lg text-sm">DV</span>
            DigiVet
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
            <Link to="/features" className="hover:text-teal-600 transition-colors">Features</Link>
            <Link to="/pricing" className="hover:text-teal-600 transition-colors">Pricing</Link>
            <Link to="/blog" className="hover:text-teal-600 transition-colors">Blog</Link>
          </nav>
          <div className="flex items-center gap-3">
            <a href="/wp-login.php" className="text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors px-4 py-2">
              Log In
            </a>
            <Link to="/pricing" className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold text-xl text-white">
              <span className="bg-teal-600 text-white p-1.5 rounded-lg text-sm">DV</span>
              DigiVet
            </div>
            <p className="text-sm">
              SaaS Manajemen Klinik Hewan terlengkap untuk meningkatkan kualitas pelayanan klinik Anda.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Fitur</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/features" className="hover:text-teal-400 transition-colors">Manajemen Antrian</Link></li>
              <li><Link to="/features" className="hover:text-teal-400 transition-colors">Rekam Medis (SOAP)</Link></li>
              <li><Link to="/features" className="hover:text-teal-400 transition-colors">Apotek & Inventori</Link></li>
              <li><Link to="/features" className="hover:text-teal-400 transition-colors">Kasir & Transaksi</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-teal-400 transition-colors">Tentang Kami</Link></li>
              <li><Link to="/blog" className="hover:text-teal-400 transition-colors">Blog & Berita</Link></li>
              <li><Link to="/pricing" className="hover:text-teal-400 transition-colors">Paket & Harga</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="#" className="hover:text-teal-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-teal-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-xs">
          &copy; {new Date().getFullYear()} DigiVet Platform. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
