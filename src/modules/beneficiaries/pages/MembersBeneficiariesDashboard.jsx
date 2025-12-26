import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, UserPlus, Search, Filter, CheckCircle, ChevronRight, MapPin, FileText, AlertCircle } from 'lucide-react';
import clsx from 'clsx';
import { useCollection } from '../../../core/firebase/useCollection';
import { db } from '../../../core/firebase/firebase';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';

export const MembersBeneficiariesDashboard = () => {
  const navigate = useNavigate();
  const [refreshKey, setRefreshKey] = React.useState(0);
  const { data: socios, loading, error } = useCollection('socios', { orderByField: 'razonSocial', direction: 'asc', refreshKey });
  const [form, setForm] = React.useState({
    razonSocial: '',
    ruc: '',
    representante: '',
    identificacion: '',
    fechaConstitucion: '',
    fechaAfiliacion: '',
    pais: '',
    provincia: '',
    ciudad: '',
    tipo: 'Activo',
    estado: 'Activo',
  });

  const handleAddSocio = async (event) => {
    event.preventDefault();
    try {
      await addDoc(collection(db, 'socios'), {
        razonSocial: form.razonSocial,
        ruc: form.ruc,
        representante: form.representante,
        identificacion: form.identificacion,
        fechaConstitucion: form.fechaConstitucion,
        fechaAfiliacion: form.fechaAfiliacion,
        ubicacion: {
          pais: form.pais,
          provincia: form.provincia,
          ciudad: form.ciudad,
        },
        tipo: form.tipo,
        estado: form.estado,
      });
      setForm({
        razonSocial: '',
        ruc: '',
        representante: '',
        identificacion: '',
        fechaConstitucion: '',
        fechaAfiliacion: '',
        pais: '',
        provincia: '',
        ciudad: '',
        tipo: 'Activo',
        estado: 'Activo',
      });
      setRefreshKey((prev) => prev + 1);
    } catch (e) {
      window.alert('No se pudo guardar el socio. Verifica permisos de Firestore.');
    }
  };

  const handleEdit = async (socio) => {
    if (!socio.id) return;
    const newTipo = window.prompt('Tipo de socio', socio.tipo ?? '');
    if (newTipo === null) return;
    try {
      await updateDoc(doc(db, 'socios', socio.id), { tipo: newTipo });
    } catch (e) {
      // ignore
    }
  };

  const handleDelete = async (socio) => {
    if (!socio.id) return;
    const confirmDelete = window.confirm('¿Eliminar socio?');
    if (!confirmDelete) return;
    try {
      await deleteDoc(doc(db, 'socios', socio.id));
      setRefreshKey((prev) => prev + 1);
    } catch (e) {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Socios de la organizacion</h1>
          <p className="text-gray-500 mt-1">
            Gestion de miembros legales, fichas individuales y actualizaciones requeridas por el gremio.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium cursor-pointer">
            <Filter size={18} />
            <span>Filtros</span>
          </button>
        </div>
      </div>

      <form
        onSubmit={handleAddSocio}
        className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        <div className="md:col-span-2">
          <label className="text-xs font-semibold text-gray-600">Razon social</label>
          <input
            required
            value={form.razonSocial}
            onChange={(e) => setForm((p) => ({ ...p, razonSocial: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">RUC</label>
          <input
            value={form.ruc}
            onChange={(e) => setForm((p) => ({ ...p, ruc: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Representante Legal</label>
          <input
            value={form.representante}
            onChange={(e) => setForm((p) => ({ ...p, representante: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Identificacion</label>
          <input
            value={form.identificacion}
            onChange={(e) => setForm((p) => ({ ...p, identificacion: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Fecha constitucion</label>
          <input
            type="date"
            value={form.fechaConstitucion}
            onChange={(e) => setForm((p) => ({ ...p, fechaConstitucion: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Fecha afiliacion</label>
          <input
            type="date"
            value={form.fechaAfiliacion}
            onChange={(e) => setForm((p) => ({ ...p, fechaAfiliacion: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Pais</label>
          <input
            value={form.pais}
            onChange={(e) => setForm((p) => ({ ...p, pais: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Provincia</label>
          <input
            value={form.provincia}
            onChange={(e) => setForm((p) => ({ ...p, provincia: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Ciudad</label>
          <input
            value={form.ciudad}
            onChange={(e) => setForm((p) => ({ ...p, ciudad: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Tipo de socio</label>
          <input
            value={form.tipo}
            onChange={(e) => setForm((p) => ({ ...p, tipo: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Estado</label>
          <input
            value={form.estado}
            onChange={(e) => setForm((p) => ({ ...p, estado: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="md:col-span-1 flex items-end">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors shadow-sm font-medium cursor-pointer"
          >
            <UserPlus size={18} />
            <span>Agregar socio</span>
          </button>
        </div>
      </form>

      <div className="flex items-center gap-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg px-4 py-3">
        <Users size={16} className="text-brand-600" />
        <span>Socios registrados: {socios.length}</span>
      </div>

      {loading && (
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-600">Cargando socios desde Firebase...</div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700 flex items-center gap-2">
          <AlertCircle size={16} /> No se pudo cargar socios: {error.message}
        </div>
      )}

      {/* Tarjetas apiladas por socio */}
      <div className="space-y-4">
        {socios.length === 0 && !loading && (
          <div className="bg-white border border-dashed border-gray-200 rounded-xl p-4 text-sm text-gray-500 text-center">
            No hay socios registrados en Firestore.
          </div>
        )}
        {socios.map((socio) => (
          <div
            key={socio.id}
            className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col gap-3 cursor-pointer hover:border-brand-200 transition-colors"
            onClick={() => navigate(`/members/${socio.id}`)}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase font-semibold text-gray-500 tracking-wide">Razon social</p>
                <h3 className="text-lg font-bold text-gray-900">{socio.razonSocial}</h3>
                <p className="text-sm text-gray-600">RUC: {socio.ruc}</p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={clsx(
                    'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border',
                    socio.estado === 'Activo'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                      : 'bg-gray-50 text-gray-600 border-gray-200'
                  )}
                >
                  <CheckCircle size={14} />
                  {socio.estado}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                  {socio.tipo}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-gray-700">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Representante legal</p>
                <p>{socio.representante}</p>
                <p className="text-gray-500 text-xs">ID: {socio.identificacion}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Fechas</p>
                <p>Constitucion: {socio.fechaConstitucion}</p>
                <p>Afiliacion: {socio.fechaAfiliacion}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Ubicacion</p>
                <p className="flex items-center gap-1">
                  <MapPin size={14} className="text-gray-500" />
                  {socio.ubicacion?.ciudad}, {socio.ubicacion?.provincia}, {socio.ubicacion?.pais}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-brand-700">
              <div className="inline-flex items-center gap-1 text-gray-600">
                <FileText size={16} />
                <span>Ver ficha completa</span>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
          </div>
        ))}
      </div>

      {/* Base de datos de socios */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <FileText size={16} className="text-brand-600" />
            <span>Base de datos de socios</span>
          </div>
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Buscar por razon social, RUC o representante..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
            />
          </div>
        </div>
        
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-semibold border-b border-gray-200">
            <tr>
              <th className="px-4 py-3">Razon social</th>
              <th className="px-4 py-3">RUC</th>
              <th className="px-4 py-3">Representante Legal</th>
              <th className="px-4 py-3">Identificacion</th>
              <th className="px-4 py-3">Fecha de constitucion</th>
              <th className="px-4 py-3">Fecha de afiliacion</th>
              <th className="px-4 py-3">Ubicacion</th>
              <th className="px-4 py-3">Tipo de socio</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {socios.map((socio) => (
              <tr
                key={socio.id}
                className="hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => navigate(`/members/${socio.id}`)}
              >
                <td className="px-4 py-3 text-gray-900 font-semibold">{socio.razonSocial}</td>
                <td className="px-4 py-3 text-gray-700">{socio.ruc}</td>
                <td className="px-4 py-3 text-gray-700">{socio.representante}</td>
                <td className="px-4 py-3 text-gray-700">{socio.identificacion}</td>
                <td className="px-4 py-3 text-gray-700">{socio.fechaConstitucion}</td>
                <td className="px-4 py-3 text-gray-700">{socio.fechaAfiliacion}</td>
                <td className="px-4 py-3 text-gray-700">
                  {socio.ubicacion?.pais}, {socio.ubicacion?.provincia}, {socio.ubicacion?.ciudad}
                </td>
            <td className="px-4 py-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                {socio.tipo}
              </span>
            </td>
            <td className="px-4 py-3 text-right space-x-2">
              <button
                className="text-xs font-semibold text-amber-700 hover:text-amber-800"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(socio);
                }}
              >
                Editar
              </button>
              <button
                className="text-xs font-semibold text-red-700 hover:text-red-800"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(socio);
                }}
              >
                Eliminar
              </button>
              <ChevronRight className="inline-block text-gray-300" size={18} />
            </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
