import React, { useMemo } from 'react';
import {
  Users,
  Building2,
  Truck,
  ShieldAlert,
  ShieldCheck,
  FileDown,
  Search,
  Filter,
  ChevronRight,
} from 'lucide-react';
import clsx from 'clsx';

const PARTNERS = [
  {
    id: 'bp-001',
    nombre: 'Comercial Andina S.A.',
    tipo: 'Cliente',
    pais: 'Ecuador',
    industria: 'Retail',
    riesgo: 'Bajo',
    estado: 'Activo',
    doc: { nombre: 'verificacion_andina.pdf', fecha: '2024-06-15' },
  },
  {
    id: 'bp-002',
    nombre: 'Servicios Logisticos Pacífico',
    tipo: 'Proveedor',
    pais: 'Ecuador',
    industria: 'Logistica',
    riesgo: 'Medio',
    estado: 'Activo',
    doc: { nombre: 'verificacion_logistica.pdf', fecha: '2024-05-02' },
  },
  {
    id: 'bp-003',
    nombre: 'Grupo Energia Ande',
    tipo: 'Proveedor',
    pais: 'Peru',
    industria: 'Energia',
    riesgo: 'Alto',
    estado: 'En revision',
    doc: { nombre: 'verificacion_ande.pdf', fecha: '2024-04-10' },
  },
  {
    id: 'bp-004',
    nombre: 'Fundacion Impacto Verde',
    tipo: 'Cliente',
    pais: 'Colombia',
    industria: 'ONG',
    riesgo: 'Bajo',
    estado: 'Activo',
    doc: { nombre: 'verificacion_fundacion.pdf', fecha: '2024-06-30' },
  },
];

const riesgoStyles = {
  Bajo: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Medio: 'bg-amber-50 text-amber-700 border-amber-100',
  Alto: 'bg-red-50 text-red-700 border-red-100',
};

export const BusinessPartners = () => {
  const resumen = useMemo(() => {
    const clientes = PARTNERS.filter((p) => p.tipo === 'Cliente').length;
    const proveedores = PARTNERS.filter((p) => p.tipo === 'Proveedor').length;
    const verificados = PARTNERS.filter((p) => !!p.doc?.nombre).length;
    return { clientes, proveedores, verificados };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Asociados de Negocio</h1>
          <p className="text-gray-500 mt-1">
            Base de datos de clientes y proveedores con documento de verificacion de riesgo por cada asociado.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium cursor-pointer">
            <Filter size={18} />
            <span>Filtros</span>
          </button>
          <button className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors shadow-sm font-medium cursor-pointer">
            <Users size={18} />
            <span>Agregar asociado</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 rounded-lg bg-blue-50 text-blue-700">
            <Building2 size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Clientes</p>
            <p className="text-2xl font-bold text-gray-900">{resumen.clientes}</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 rounded-lg bg-amber-50 text-amber-700">
            <Truck size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Proveedores</p>
            <p className="text-2xl font-bold text-gray-900">{resumen.proveedores}</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700">
            <ShieldCheck size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Docs verificados</p>
            <p className="text-2xl font-bold text-gray-900">{resumen.verificados}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <ShieldAlert size={16} className="text-brand-600" />
            <span>Base de datos de clientes y proveedores</span>
          </div>
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Buscar por razon social, tipo o pais..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-semibold border-b border-gray-200">
            <tr>
              <th className="px-4 py-3">Razon social</th>
              <th className="px-4 py-3">Tipo</th>
              <th className="px-4 py-3">Pais</th>
              <th className="px-4 py-3">Industria</th>
              <th className="px-4 py-3">Nivel de riesgo</th>
              <th className="px-4 py-3">Doc. verificacion</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {PARTNERS.map((partner) => (
              <tr key={partner.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-semibold text-gray-900">{partner.nombre}</td>
                <td className="px-4 py-3">
                  <span
                    className={clsx(
                      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border',
                      partner.tipo === 'Cliente'
                        ? 'bg-blue-50 text-blue-700 border-blue-100'
                        : 'bg-amber-50 text-amber-700 border-amber-100'
                    )}
                  >
                    {partner.tipo}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-700">{partner.pais}</td>
                <td className="px-4 py-3 text-gray-700">{partner.industria}</td>
                <td className="px-4 py-3">
                  <span
                    className={clsx(
                      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border',
                      riesgoStyles[partner.riesgo] ?? 'bg-gray-50 text-gray-700 border-gray-200'
                    )}
                  >
                    {partner.riesgo}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col text-gray-700">
                    <span className="font-medium">{partner.doc?.nombre ?? 'No adjunto'}</span>
                    {partner.doc?.fecha && <span className="text-xs text-gray-500">Actualizado: {partner.doc.fecha}</span>}
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-700">{partner.estado}</td>
                <td className="px-4 py-3 text-right">
                  <button className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">
                    <FileDown size={16} />
                    <span>Verificar</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
