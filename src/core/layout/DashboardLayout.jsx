import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
  Landmark, 
  Users, 
  Handshake, 
  LayoutDashboard, 
  SlidersHorizontal,
  Menu,
  X,
  Bell
} from 'lucide-react';
import clsx from 'clsx';

const NAV_ITEMS = [
  { name: 'Resumen', path: '/overview', icon: LayoutDashboard },
  { name: 'Gobernanza Legal', path: '/governance', icon: Landmark },
  { name: 'Configuracion General', path: '/settings', icon: SlidersHorizontal },
  { name: 'Socios', path: '/members', icon: Users },
  { name: 'Asociados de Negocio', path: '/stakeholders', icon: Handshake },
  { name: 'Finanzas', path: '/finance', icon: Landmark },
];

export const DashboardLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const getPageTitle = () => {
    const current = NAV_ITEMS.find(item => location.pathname.startsWith(item.path));
    return current ? current.name : 'Panel de Control';
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Barra Lateral (Sidebar) */}
      <aside 
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-800">
          <span className="font-bold text-xl tracking-wider text-brand-100">LYTIKS GOVERNANCE</span>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X size={24} />
          </button>
        </div>
        
        <nav className="mt-6 px-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                  isActive 
                    ? 'bg-brand-600 text-white shadow-md' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                )
              }
            >
              <item.icon size={20} className="group-hover:scale-110 transition-transform" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Contenido Principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex h-16 items-center bg-white border-b border-gray-200 px-6 justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600">
              <Menu size={24} />
            </button>
            <h2 className="text-lg font-semibold text-gray-700 hidden sm:block">
              {getPageTitle()}
            </h2>
          </div>
          
          <div className="flex items-center gap-6">
             <button className="relative text-gray-500 hover:text-brand-600 transition-colors">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
             </button>
             <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
                <div className="text-right hidden sm:block leading-tight">
                   <p className="text-sm font-semibold text-gray-900">Admin Usuario</p>
                   <p className="text-xs text-gray-500">Fundación Esperanza</p>
                </div>
                <div className="h-9 w-9 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 font-bold border border-brand-200">
                   A
                </div>
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
