import React, { useMemo } from 'react';
import {
  LayoutDashboard,
  Landmark,
  Users,
  Handshake,
  FolderKanban,
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  ShieldCheck,
  ClipboardList,
  MapPin,
} from 'lucide-react';

const INGRESOS = [
  { periodo: 'Ene 2024', cuotas: 12000, servicios: 8000, eventos: 4500, otros: 1500 },
  { periodo: 'Feb 2024', cuotas: 11500, servicios: 9000, eventos: 5200, otros: 1800 },
  { periodo: 'Mar 2024', cuotas: 13000, servicios: 8500, eventos: 6100, otros: 1600 },
  { periodo: 'Abr 2024', cuotas: 12500, servicios: 9200, eventos: 4800, otros: 2000 },
];

const GASTOS = [
  { periodo: 'Ene 2024', operaciones: 7000, programas: 5000, eventos: 2500, tecnologia: 1800 },
  { periodo: 'Feb 2024', operaciones: 6800, programas: 5400, eventos: 2100, tecnologia: 1900 },
  { periodo: 'Mar 2024', operaciones: 7200, programas: 5600, eventos: 2300, tecnologia: 2000 },
  { periodo: 'Abr 2024', operaciones: 7500, programas: 5200, eventos: 2600, tecnologia: 2100 },
];

const PROYECTOS = [
  { id: 'pr-01', titulo: 'Programa de Becas Rurales', fondos: 60000, zona: 'Sierra Centro', estado: 'Ejecucion' },
  { id: 'pr-02', titulo: 'Agua Segura para Comunidades', fondos: 45000, zona: 'Costa y Amazonia', estado: 'Inicio' },
];

const DONANTES = [
  { id: 'do-01', nombre: 'Fundacion Horizonte', monto: 15000, objeto: 'Becas educativas' },
  { id: 'do-02', nombre: 'Empresa Verde S.A.', monto: 22000, objeto: 'Infraestructura de agua' },
];

const currency = (value) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

export const OverviewDashboard = () => {
  const resumenFinanzas = useMemo(() => {
    const totalIngresos = INGRESOS.reduce(
      (sum, row) => sum + row.cuotas + row.servicios + row.eventos + row.otros,
      0
    );
    const totalGastos = GASTOS.reduce(
      (sum, row) => sum + row.operaciones + row.programas + row.eventos + row.tecnologia,
      0
    );
    const fondosProyectos = PROYECTOS.reduce((sum, p) => sum + p.fondos, 0);
    return { totalIngresos, totalGastos, saldo: totalIngresos - totalGastos, fondosProyectos };
  }, []);

  const govDocs = {
    estatutos: 3,
    directiva: 2,
    actas: 42,
    manuales: 7,
    comisiones: 12,
  };

  const socios = { total: 135, activos: 120, adherentes: 10, fundadores: 5 };
  const asociados = { clientes: 2, proveedores: 2 };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-blue-50 text-blue-700">
          <LayoutDashboard size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Resumen general</h1>
          <p className="text-gray-500">Panel consolidado de gobernanza, socios, asociados de negocio y finanzas.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 rounded-lg bg-indigo-50 text-indigo-700">
            <Landmark size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Documentos</p>
            <p className="text-2xl font-bold text-gray-900">{govDocs.actas + govDocs.manuales + govDocs.estatutos}</p>
            <p className="text-xs text-gray-500">Actas, estatutos, manuales</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700">
            <Users size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Socios activos</p>
            <p className="text-2xl font-bold text-gray-900">{socios.total}</p>
            <p className="text-xs text-gray-500">Incluye fundadores y adherentes</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 rounded-lg bg-amber-50 text-amber-700">
            <Handshake size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Asociados negocio</p>
            <p className="text-2xl font-bold text-gray-900">{asociados.clientes + asociados.proveedores}</p>
            <p className="text-xs text-gray-500">Clientes y proveedores verificados</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 rounded-lg bg-blue-50 text-blue-700">
            <FolderKanban size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Fondos proyectos</p>
            <p className="text-2xl font-bold text-gray-900">{currency(resumenFinanzas.fondosProyectos)}</p>
            <p className="text-xs text-gray-500">Asignados</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Finanzas</p>
              <h3 className="text-lg font-bold text-gray-900">Resumen de ingresos y gastos</h3>
              <p className="text-sm text-gray-500">Temporalidad agregada por categoria</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-gray-100 rounded-lg p-4 bg-gray-50">
              <div className="flex items-center gap-2 text-gray-700">
                <ArrowDownCircle size={18} className="text-emerald-600" />
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Ingresos</p>
                  <p className="text-xl font-bold text-gray-900">{currency(resumenFinanzas.totalIngresos)}</p>
                </div>
              </div>
              <div className="mt-3 space-y-2 text-sm text-gray-700">
                <div className="flex justify-between"><span>Cuotas + Servicios</span><span>{currency(INGRESOS.reduce((s,r)=>s+r.cuotas+r.servicios,0))}</span></div>
                <div className="flex justify-between"><span>Eventos</span><span>{currency(INGRESOS.reduce((s,r)=>s+r.eventos,0))}</span></div>
                <div className="flex justify-between"><span>Otros</span><span>{currency(INGRESOS.reduce((s,r)=>s+r.otros,0))}</span></div>
              </div>
            </div>
            <div className="border border-gray-100 rounded-lg p-4 bg-gray-50">
              <div className="flex items-center gap-2 text-gray-700">
                <ArrowUpCircle size={18} className="text-red-600" />
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Gastos</p>
                  <p className="text-xl font-bold text-gray-900">{currency(resumenFinanzas.totalGastos)}</p>
                </div>
              </div>
              <div className="mt-3 space-y-2 text-sm text-gray-700">
                <div className="flex justify-between"><span>Operaciones + Programas</span><span>{currency(GASTOS.reduce((s,r)=>s+r.operaciones+r.programas,0))}</span></div>
                <div className="flex justify-between"><span>Eventos</span><span>{currency(GASTOS.reduce((s,r)=>s+r.eventos,0))}</span></div>
                <div className="flex justify-between"><span>Tecnologia</span><span>{currency(GASTOS.reduce((s,r)=>s+r.tecnologia,0))}</span></div>
              </div>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <span className="font-semibold text-gray-800">Saldo</span>: {currency(resumenFinanzas.saldo)} — revisa detalle en pestaña Finanzas.
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-blue-600" />
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Gobernanza</p>
              <h3 className="text-lg font-bold text-gray-900">Documentos clave</h3>
            </div>
          </div>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex justify-between"><span>Estatutos (versiones)</span><span className="font-semibold text-gray-900">{govDocs.estatutos}</span></div>
            <div className="flex justify-between"><span>Directivas</span><span className="font-semibold text-gray-900">{govDocs.directiva}</span></div>
            <div className="flex justify-between"><span>Actas (Asamblea + Directorio + Comisiones)</span><span className="font-semibold text-gray-900">{govDocs.actas + govDocs.comisiones}</span></div>
            <div className="flex justify-between"><span>Manuales / guias</span><span className="font-semibold text-gray-900">{govDocs.manuales}</span></div>
          </div>
          <div className="text-xs text-gray-500">Gestion completa en la seccion Gobernanza.</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-emerald-600" />
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Socios</p>
              <h3 className="text-lg font-bold text-gray-900">Distribucion y altas recientes</h3>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm text-gray-700">
            <div className="border border-gray-100 rounded-lg p-3 bg-gray-50">
              <p className="text-xs text-gray-500">Activos</p>
              <p className="text-lg font-bold text-gray-900">{socios.activos}</p>
            </div>
            <div className="border border-gray-100 rounded-lg p-3 bg-gray-50">
              <p className="text-xs text-gray-500">Adherentes</p>
              <p className="text-lg font-bold text-gray-900">{socios.adherentes}</p>
            </div>
            <div className="border border-gray-100 rounded-lg p-3 bg-gray-50">
              <p className="text-xs text-gray-500">Fundadores</p>
              <p className="text-lg font-bold text-gray-900">{socios.fundadores}</p>
            </div>
            <div className="border border-gray-100 rounded-lg p-3 bg-gray-50">
              <p className="text-xs text-gray-500">Nuevos ultimos 30 dias</p>
              <p className="text-lg font-bold text-gray-900">6</p>
            </div>
          </div>
          <div className="text-sm text-gray-600">Ve fichas completas en la seccion Socios.</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 space-y-4">
          <div className="flex items-center gap-2">
            <FolderKanban size={18} className="text-amber-600" />
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Proyectos y donantes</p>
              <h3 className="text-lg font-bold text-gray-900">Fondos y aportes</h3>
            </div>
          </div>
          <div className="space-y-3">
            {PROYECTOS.map((p) => (
              <div key={p.id} className="border border-gray-100 rounded-lg p-3 bg-gray-50">
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-gray-900">{p.titulo}</p>
                  <span className="text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 rounded-full px-2 py-1">
                    {p.estado}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-700 mt-1">
                  <span>Zona: {p.zona}</span>
                  <span className="font-semibold">{currency(p.fondos)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-3 space-y-2 text-sm text-gray-700">
            <p className="font-semibold text-gray-900">Donantes recientes</p>
            {DONANTES.map((d) => (
              <div key={d.id} className="flex justify-between text-sm">
                <span>{d.nombre} — {d.objeto}</span>
                <span className="font-semibold">{currency(d.monto)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
