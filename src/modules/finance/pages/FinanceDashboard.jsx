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
import { useCollection } from '../../../core/firebase/useCollection';
import { db } from '../../../core/firebase/firebase';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';

const currency = (value) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

export const FinanceDashboard = () => {
  const [tab, setTab] = useState('resumen');
  const [refreshKey, setRefreshKey] = useState(0);
  const { data: ingresosRaw, loading: ingresosLoading } = useCollection('ingresos', {
    orderByField: 'periodo',
    direction: 'asc',
  });
  const { data: gastosRaw, loading: gastosLoading } = useCollection('gastos', {
    orderByField: 'periodo',
    direction: 'asc',
  });
  const { data: proyectos, loading: proyectosLoading } = useCollection('proyectos', { orderByField: 'titulo', direction: 'asc', refreshKey });
  const { data: donantes, loading: donantesLoading } = useCollection('donantes', { orderByField: 'fecha', direction: 'desc', refreshKey });
  const [formProyecto, setFormProyecto] = useState({
    titulo: '',
    fondos: '',
    fuente: '',
    zona: '',
    beneficiarios: '',
    impacto: '',
    duracion: '',
    estado: 'Planificacion',
  });
  const [formDonante, setFormDonante] = useState({
    nombre: '',
    monto: '',
    objeto: '',
    fecha: '',
    medio: '',
    restricciones: '',
  });
  const handleEditProyecto = async (proyecto) => {
    if (!proyecto.id) return;
    const nuevosFondos = window.prompt('Fondos asignados', proyecto.fondos ?? '');
    if (nuevosFondos === null) return;
    try {
      await updateDoc(doc(db, 'proyectos', proyecto.id), { fondos: Number(nuevosFondos) || 0 });
    } catch (e) {
      // ignore
    }
  };

  const handleDeleteProyecto = async (proyecto) => {
    if (!proyecto.id) return;
    const confirmDelete = window.confirm('¿Eliminar proyecto?');
    if (!confirmDelete) return;
    try {
      await deleteDoc(doc(db, 'proyectos', proyecto.id));
    } catch (e) {
      // ignore
    }
  };

  const handleEditDonante = async (donante) => {
    if (!donante.id) return;
    const nuevoMonto = window.prompt('Monto donado', donante.monto ?? '');
    if (nuevoMonto === null) return;
    try {
      await updateDoc(doc(db, 'donantes', donante.id), { monto: Number(nuevoMonto) || 0 });
    } catch (e) {
      // ignore
    }
  };

  const handleDeleteDonante = async (donante) => {
    if (!donante.id) return;
    const confirmDelete = window.confirm('¿Eliminar donante?');
    if (!confirmDelete) return;
    try {
      await deleteDoc(doc(db, 'donantes', donante.id));
    } catch (e) {
      // ignore
    }
  };

  const handleAddProyecto = async (event) => {
    event.preventDefault();
    try {
      await addDoc(collection(db, 'proyectos'), {
        ...formProyecto,
        fondos: Number(formProyecto.fondos) || 0,
      });
      setFormProyecto({
        titulo: '',
        fondos: '',
        fuente: '',
        zona: '',
        beneficiarios: '',
        impacto: '',
        duracion: '',
        estado: 'Planificacion',
      });
      setRefreshKey((prev) => prev + 1);
    } catch (e) {
      window.alert('No se pudo guardar el proyecto en Firestore.');
    }
  };

  const handleAddDonante = async (event) => {
    event.preventDefault();
    try {
      await addDoc(collection(db, 'donantes'), {
        ...formDonante,
        monto: Number(formDonante.monto) || 0,
      });
      setFormDonante({ nombre: '', monto: '', objeto: '', fecha: '', medio: '', restricciones: '' });
      setRefreshKey((prev) => prev + 1);
    } catch (e) {
      window.alert('No se pudo guardar el donante en Firestore.');
    }
  };

  const resumen = useMemo(() => {
    const totalIngresos = ingresosRaw.reduce(
      (sum, row) => sum + (Number(row.cuotas) || 0) + (Number(row.servicios) || 0) + (Number(row.eventos) || 0) + (Number(row.otros) || 0),
      0
    );
    const totalGastos = gastosRaw.reduce(
      (sum, row) =>
        sum + (Number(row.operaciones) || 0) + (Number(row.programas) || 0) + (Number(row.eventos) || 0) + (Number(row.tecnologia) || 0),
      0
    );
    const fondosProyectos = proyectos.reduce((sum, p) => sum + (Number(p.fondos) || 0), 0);
    return {
      totalIngresos,
      totalGastos,
      saldo: totalIngresos - totalGastos,
      fondosProyectos,
    };
  }, [gastosRaw, ingresosRaw, proyectos]);

  const INGRESOS = useMemo(
    () =>
      ingresosRaw.map((row) => ({
        periodo: row.periodo,
        cuotas: Number(row.cuotas) || 0,
        servicios: Number(row.servicios) || 0,
        eventos: Number(row.eventos) || 0,
        otros: Number(row.otros) || 0,
      })),
    [ingresosRaw]
  );

  const GASTOS = useMemo(
    () =>
      gastosRaw.map((row) => ({
        periodo: row.periodo,
        operaciones: Number(row.operaciones) || 0,
        programas: Number(row.programas) || 0,
        eventos: Number(row.eventos) || 0,
        tecnologia: Number(row.tecnologia) || 0,
      })),
    [gastosRaw]
  );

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
          {(ingresosLoading || gastosLoading) && (
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-600">Cargando datos financieros...</div>
          )}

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
          <form
            onSubmit={handleAddProyecto}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-600">Titulo</label>
              <input
                required
                value={formProyecto.titulo}
                onChange={(e) => setFormProyecto((p) => ({ ...p, titulo: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Fondos</label>
              <input
                type="number"
                value={formProyecto.fondos}
                onChange={(e) => setFormProyecto((p) => ({ ...p, fondos: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Fuente</label>
              <input
                value={formProyecto.fuente}
                onChange={(e) => setFormProyecto((p) => ({ ...p, fuente: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Zona</label>
              <input
                value={formProyecto.zona}
                onChange={(e) => setFormProyecto((p) => ({ ...p, zona: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-600">Beneficiarios</label>
              <input
                value={formProyecto.beneficiarios}
                onChange={(e) => setFormProyecto((p) => ({ ...p, beneficiarios: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-600">Impacto</label>
              <input
                value={formProyecto.impacto}
                onChange={(e) => setFormProyecto((p) => ({ ...p, impacto: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Duracion</label>
              <input
                value={formProyecto.duracion}
                onChange={(e) => setFormProyecto((p) => ({ ...p, duracion: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Estado</label>
              <input
                value={formProyecto.estado}
                onChange={(e) => setFormProyecto((p) => ({ ...p, estado: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors shadow-sm font-medium cursor-pointer"
              >
                <FolderKanban size={16} />
                <span>Agregar proyecto</span>
              </button>
            </div>
          </form>
          {proyectosLoading && (
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-600">Cargando proyectos...</div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {proyectos.length === 0 && !proyectosLoading && (
              <div className="bg-white border border-dashed border-gray-200 rounded-xl p-5 text-center text-gray-500 lg:col-span-2">
                No hay proyectos registrados en Firestore.
              </div>
            )}
            {proyectos.map((proyecto) => (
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
                <div className="flex items-center gap-3 text-xs font-semibold text-gray-700">
                  <button
                    className="text-amber-700 hover:text-amber-800"
                    onClick={() => handleEditProyecto(proyecto)}
                  >
                    Editar
                  </button>
                  <button
                    className="text-red-700 hover:text-red-800"
                    onClick={() => handleDeleteProyecto(proyecto)}
                  >
                    Eliminar
                  </button>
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
          <form
            onSubmit={handleAddDonante}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            <div>
              <label className="text-xs font-semibold text-gray-600">Nombre</label>
              <input
                required
                value={formDonante.nombre}
                onChange={(e) => setFormDonante((p) => ({ ...p, nombre: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Monto</label>
              <input
                type="number"
                value={formDonante.monto}
                onChange={(e) => setFormDonante((p) => ({ ...p, monto: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Fecha</label>
              <input
                type="date"
                value={formDonante.fecha}
                onChange={(e) => setFormDonante((p) => ({ ...p, fecha: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-600">Objeto</label>
              <input
                value={formDonante.objeto}
                onChange={(e) => setFormDonante((p) => ({ ...p, objeto: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Medio</label>
              <input
                value={formDonante.medio}
                onChange={(e) => setFormDonante((p) => ({ ...p, medio: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-600">Restricciones</label>
              <input
                value={formDonante.restricciones}
                onChange={(e) => setFormDonante((p) => ({ ...p, restricciones: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors shadow-sm font-medium cursor-pointer"
              >
                <HandCoins size={16} />
                <span>Agregar donante</span>
              </button>
            </div>
          </form>
          {donantesLoading && (
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-600">Cargando donantes...</div>
          )}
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
                  <th className="px-4 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {donantes.length === 0 && !donantesLoading && (
                  <tr>
                    <td colSpan={7} className="px-4 py-4 text-center text-gray-500">
                      No hay donantes registrados en Firestore.
                    </td>
                  </tr>
                )}
                {donantes.map((donante) => (
                  <tr key={donante.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-semibold text-gray-900">{donante.nombre}</td>
                    <td className="px-4 py-3 text-gray-700">{currency(donante.monto)}</td>
                    <td className="px-4 py-3 text-gray-700">{donante.objeto}</td>
                    <td className="px-4 py-3 text-gray-700">{donante.fecha}</td>
                    <td className="px-4 py-3 text-gray-700">{donante.medio}</td>
                    <td className="px-4 py-3 text-gray-700">{donante.restricciones}</td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        className="text-xs font-semibold text-amber-700 hover:text-amber-800"
                        onClick={() => handleEditDonante(donante)}
                      >
                        Editar
                      </button>
                      <button
                        className="text-xs font-semibold text-red-700 hover:text-red-800"
                        onClick={() => handleDeleteDonante(donante)}
                      >
                        Eliminar
                      </button>
                    </td>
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

