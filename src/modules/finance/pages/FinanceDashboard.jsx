import React, { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  FolderKanban,
  HandCoins,
  Filter,
  ClipboardList,
  Users,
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
  {
    id: 'pr-01',
    titulo: 'Programa de Becas Rurales',
    fondos: 60000,
    fuente: 'Cooperante Internacional',
    zona: 'Sierra Centro',
    beneficiarios: '120 estudiantes',
    impacto: 'Mejora de continuidad escolar 15%',
    duracion: '12 meses',
  },
  {
    id: 'pr-02',
    titulo: 'Agua Segura para Comunidades',
    fondos: 45000,
    fuente: 'Fondo Verde Regional',
    zona: 'Costa y Amazonia',
    beneficiarios: '800 familias',
    impacto: 'Reduccion de enfermedades diarreicas 20%',
    duracion: '10 meses',
  },
  {
    id: 'pr-03',
    titulo: 'Emprendimiento Femenino',
    fondos: 30000,
    fuente: 'Fondos propios + donantes',
    zona: 'Quito y Guayaquil',
    beneficiarios: '60 emprendimientos',
    impacto: 'Incremento de ingresos familiares 18%',
    duracion: '8 meses',
  },
];

const DONANTES = [
  {
    id: 'do-01',
    nombre: 'Fundacion Horizonte',
    monto: 15000,
    objeto: 'Financiar becas educativas',
    fecha: '2024-03-12',
    medio: 'Transferencia',
    restricciones: 'Destinado solo a becas rurales',
  },
  {
    id: 'do-02',
    nombre: 'Empresa Verde S.A.',
    monto: 22000,
    objeto: 'Infraestructura de agua',
    fecha: '2024-04-05',
    medio: 'Convenio',
    restricciones: 'Reportes trimestrales de avance',
  },
  {
    id: 'do-03',
    nombre: 'Colecta Ciudadana',
    monto: 8000,
    objeto: 'Capital semilla a emprendimientos',
    fecha: '2024-05-18',
    medio: 'Crowdfunding',
    restricciones: 'Sin restricciones',
  },
];

const currency = (value) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

export const FinanceDashboard = () => {
  const [tab, setTab] = useState('resumen');

  const resumen = useMemo(() => {
    const totalIngresos = INGRESOS.reduce(
      (sum, row) => sum + row.cuotas + row.servicios + row.eventos + row.otros,
      0
    );
    const totalGastos = GASTOS.reduce(
      (sum, row) => sum + row.operaciones + row.programas + row.eventos + row.tecnologia,
      0
    );
    const fondosProyectos = PROYECTOS.reduce((sum, p) => sum + p.fondos, 0);
    return {
      totalIngresos,
      totalGastos,
      saldo: totalIngresos - totalGastos,
      fondosProyectos,
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Finanzas</h1>
          <p className="text-gray-500 mt-1">
            Panorama de ingresos y gastos por categoria, seguimiento de proyectos y registro de donantes.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium cursor-pointer">
          <Filter size={18} />
          <span>Filtros</span>
        </button>
      </div>

      <div className="flex gap-4 border-b border-gray-200">
        {[
          { key: 'resumen', label: 'Dashboard' },
          { key: 'proyectos', label: 'Proyectos' },
          { key: 'donantes', label: 'Donantes' },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setTab(item.key)}
            className={`py-3 px-4 border-b-2 text-sm font-semibold transition-colors ${
              tab === item.key
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'resumen' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700">
                <ArrowDownCircle size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Ingresos</p>
                <p className="text-2xl font-bold text-gray-900">{currency(resumen.totalIngresos)}</p>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-3 rounded-lg bg-red-50 text-red-700">
                <ArrowUpCircle size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Gastos</p>
                <p className="text-2xl font-bold text-gray-900">{currency(resumen.totalGastos)}</p>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-3 rounded-lg bg-blue-50 text-blue-700">
                <Wallet size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Saldo</p>
                <p className="text-2xl font-bold text-gray-900">{currency(resumen.saldo)}</p>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-3 rounded-lg bg-amber-50 text-amber-700">
                <FolderKanban size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Fondos proyectos</p>
                <p className="text-2xl font-bold text-gray-900">{currency(resumen.fondosProyectos)}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Ingresos</p>
                  <h3 className="text-lg font-bold text-gray-900">Temporalidad por area</h3>
                  <p className="text-sm text-gray-500">Cuotas, servicios, eventos y otros</p>
                </div>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={INGRESOS} barSize={22}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="periodo" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} />
                    <Legend />
                    <Bar dataKey="cuotas" stackId="ing" fill="#3b82f6" />
                    <Bar dataKey="servicios" stackId="ing" fill="#22c55e" />
                    <Bar dataKey="eventos" stackId="ing" fill="#f97316" />
                    <Bar dataKey="otros" stackId="ing" fill="#94a3b8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Gastos</p>
                  <h3 className="text-lg font-bold text-gray-900">Temporalidad por area</h3>
                  <p className="text-sm text-gray-500">Operaciones, programas, eventos y tecnologia</p>
                </div>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={GASTOS} barSize={22}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="periodo" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} />
                    <Legend />
                    <Bar dataKey="operaciones" stackId="gas" fill="#ef4444" />
                    <Bar dataKey="programas" stackId="gas" fill="#8b5cf6" />
                    <Bar dataKey="eventos" stackId="gas" fill="#f59e0b" />
                    <Bar dataKey="tecnologia" stackId="gas" fill="#0ea5e9" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'proyectos' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FolderKanban size={16} className="text-brand-600" />
            <span>Proyectos activos y fondos asignados</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {PROYECTOS.map((proyecto) => (
              <div key={proyecto.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase font-semibold text-gray-500 tracking-wide">Proyecto</p>
                    <h3 className="text-lg font-bold text-gray-900">{proyecto.titulo}</h3>
                    <p className="text-sm text-gray-600">Fondos asignados: {currency(proyecto.fondos)}</p>
                  </div>
                  <span className="text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 rounded-full px-2 py-1">
                    {proyecto.duracion}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <HandCoins size={16} className="text-amber-600" />
                    <span>Fuente: {proyecto.fuente}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-gray-500" />
                    <span>Zona: {proyecto.zona}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-emerald-600" />
                    <span>Beneficiarios: {proyecto.beneficiarios}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ClipboardList size={16} className="text-indigo-600" />
                    <span>Impacto: {proyecto.impacto}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'donantes' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <HandCoins size={16} className="text-brand-600" />
            <span>Registro de donantes y objeto de la donacion</span>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-600 font-semibold border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3">Donante</th>
                  <th className="px-4 py-3">Monto</th>
                  <th className="px-4 py-3">Objeto</th>
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3">Medio</th>
                  <th className="px-4 py-3">Restricciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {DONANTES.map((donante) => (
                  <tr key={donante.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-semibold text-gray-900">{donante.nombre}</td>
                    <td className="px-4 py-3 text-gray-700">{currency(donante.monto)}</td>
                    <td className="px-4 py-3 text-gray-700">{donante.objeto}</td>
                    <td className="px-4 py-3 text-gray-700">{donante.fecha}</td>
                    <td className="px-4 py-3 text-gray-700">{donante.medio}</td>
                    <td className="px-4 py-3 text-gray-700">{donante.restricciones}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
