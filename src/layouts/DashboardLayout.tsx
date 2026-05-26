import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { 
  Users, 
  Layers, 
  Calendar, 
  Heart, 
  ShieldAlert, 
  ShoppingBag, 
  CreditCard, 
  Settings, 
  LogOut, 
  FolderHeart,
  Activity,
  UserCheck
} from 'lucide-react';

export const DashboardLayout: React.FC = () => {
  const { user, clinicName, logout } = useAuth();
  const location = useLocation();

  const menuItems = [
    { name: 'Antrian', path: '/dashboard/queue', icon: Calendar, roles: ['manage_clinic', 'veterinarian', 'cashier', 'staff'] },
    { name: 'Data Hewan', path: '/dashboard/animals', icon: Heart, roles: ['manage_clinic', 'veterinarian', 'staff'] },
    { name: 'Pemilik Hewan', path: '/dashboard/owners', icon: Users, roles: ['manage_clinic', 'veterinarian', 'staff'] },
    { name: 'Rekam Medis', path: '/dashboard/medical-records', icon: FolderHeart, roles: ['manage_clinic', 'veterinarian'] },
    { name: 'Apotek', path: '/dashboard/pharmacy', icon: ShoppingBag, roles: ['manage_clinic', 'veterinarian', 'cashier'] },
    { name: 'Kasir', path: '/dashboard/cashier', icon: CreditCard, roles: ['manage_clinic', 'cashier'] },
    { name: 'Pengaturan', path: '/dashboard/settings', icon: Settings, roles: ['manage_clinic'] },
    { name: 'User Manajemen', path: '/dashboard/users', icon: UserCheck, roles: ['manage_clinic'] },
    { name: 'Activity Log', path: '/dashboard/activity-log', icon: Activity, roles: ['manage_clinic'] },
    { name: 'Subscription', path: '/dashboard/subscription', icon: Layers, roles: ['manage_clinic'] },
  ];

  const hasRole = (allowedRoles?: string[]) => {
    if (!allowedRoles) return true;
    if (!user) return false;
    // Super admins bypass roles
    if (user.roles.includes('administrator')) return true;
    return allowedRoles.some(r => user.roles.includes(r));
  };

  return (
    <div className="flex h-screen bg-slate-100 text-slate-800 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="h-16 px-6 border-b border-slate-800 flex items-center gap-2 font-bold text-lg text-white">
          <span className="bg-teal-500 text-white p-1 rounded text-xs">DV</span>
          DigiVet Portal
        </div>
        <div className="px-6 py-4 border-b border-slate-800">
          <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Klinik</div>
          <div className="text-sm font-medium text-white truncate">{clinicName || 'Loading clinic...'}</div>
        </div>
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {menuItems
            .filter(item => hasRole(item.roles))
            .map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-950/30 hover:text-red-300 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-500" />
            <span className="text-sm text-slate-500">
              Subscription Status: <strong className="text-teal-600">Active (PRO)</strong>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-semibold">{user?.display_name || 'User'}</div>
              <div className="text-xs text-slate-400 capitalize">{user?.roles[0] || 'Staff'}</div>
            </div>
            <div className="w-9 h-9 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-sm">
              {user?.display_name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
