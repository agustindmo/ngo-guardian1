import React, { useMemo, useState } from 'react';
import {
  Users,
  Building2,
  Truck,
  ShieldAlert,
  ShieldCheck,
  FileDown,
  Search,
  Filter,
} from 'lucide-react';
import clsx from 'clsx';
import { useCollection } from '../../../core/firebase/useCollection';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../../core/firebase/firebase';

const riesgoStyles = {
  Bajo: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Medio: 'bg-amber-50 text-amber-700 border-amber-100',
  Alto: 'bg-red-50 text-red-700 border-red-100',
};

export const BusinessPartners = () => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [form, setForm] = useState({
    nombre: '',
    tipo: 'Cliente',
    pais: '',
    industria: '',
    riesgo: 'Bajo',
    estado: 'Activo',
    docUrl: '',
  });
  const { data: partners, loading, error } = useCollection('partners', { orderByField: 'nombre', direction: 'asc', refreshKey });
  const resumen = useMemo(() => {
    const clientes = partners.filter((p) => p.tipo === 'Cliente').length;
    const proveedores = partners.filter((p) => p.tipo === 'Proveedor').length;
    const verificados = partners.filter((p) => !!p.doc?.downloadUrl).length;
    return { clientes, proveedores, verificados };
  }, [partners]);

  const handleAddPartner = async (event) => {
    event.preventDefault();
    try {
      await addDoc(collection(db, 'partners'), {
        nombre: form.nombre,
        tipo: form.tipo,
        pais: form.pais,
        industria: form.industria,
        riesgo: form.riesgo,
        estado: form.estado,
        doc: form.docUrl ? { nombre: 'Verificacion', downloadUrl: form.docUrl } : {},
      });
      setForm({ nombre: '', tipo: 'Cliente', pais: '', industria: '', riesgo: 'Bajo', estado: 'Activo', docUrl: '' });
      setRefreshKey((prev) => prev + 1);
    } catch (e) {
      window.alert('No se pudo guardar el asociado. Revisa Firestore.');
    }
  };

  const handleEdit = async (partner) => {
    if (!partner.id) return;
    const newRiesgo = window.prompt('Nivel de riesgo (Bajo/Medio/Alto)', partner.riesgo ?? '');
    if (newRiesgo === null) return;
    try {
      await updateDoc(doc(db, 'partners', partner.id), { riesgo: newRiesgo });
      setRefreshKey((prev) => prev + 1);
    } catch (e) {
      // ignore
    }
  };

  const handleDelete = async (partner) => {
    if (!partner.id) return;
    const confirmDelete = window.confirm('¿Eliminar asociado de negocio?');
    if (!confirmDelete) return;
    try {
      await deleteDoc(doc(db, 'partners', partner.id));
      setRefreshKey((prev) => prev + 1);
    } catch (e) {
      // ignore
    }
  };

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
        </div>
      </div>

      <form
        onSubmit={handleAddPartner}
        className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        <div className="md:col-span-2">
          <label className="text-xs font-semibold text-gray-600">Razon social</label>
          <input
            required
            value={form.nombre}
            onChange={(e) => setForm((p) => ({ ...p, nombre: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Tipo</label>
          <select
            value={form.tipo}
            onChange={(e) => setForm((p) => ({ ...p, tipo: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
          >
            <option value="Cliente">Cliente</option>
            <option value="Proveedor">Proveedor</option>
          </select>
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
          <label className="text-xs font-semibold text-gray-600">Industria</label>
          <input
            value={form.industria}
            onChange={(e) => setForm((p) => ({ ...p, industria: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Riesgo</label>
          <select
            value={form.riesgo}
            onChange={(e) => setForm((p) => ({ ...p, riesgo: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
          >
            <option value="Bajo">Bajo</option>
            <option value="Medio">Medio</option>
            <option value="Alto">Alto</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600">Estado</label>
          <input
            value={form.estado}
            onChange={(e) => setForm((p) => ({ ...p, estado: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-xs font-semibold text-gray-600">URL doc. verificacion</label>
          <input
            value={form.docUrl}
            onChange={(e) => setForm((p) => ({ ...p, docUrl: e.target.value }))}
            placeholder="https://..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors shadow-sm font-medium cursor-pointer"
          >
            <Users size={18} />
            <span>Agregar asociado</span>
          </button>
        </div>
      </form>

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
        {loading && <div className="p-4 text-sm text-gray-600">Cargando asociados desde Firebase...</div>}
        {error && (
          <div className="p-4 text-sm text-red-700 bg-red-50 border-t border-red-200 flex items-center gap-2">
            <ShieldAlert size={16} /> No se pudieron cargar los asociados: {error.message}
          </div>
        )}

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
            {partners.length === 0 && !loading && (
              <tr>
                <td colSpan={8} className="px-4 py-4 text-center text-gray-500">
                  No hay asociados registrados en Firestore.
                </td>
              </tr>
            )}
            {partners.map((partner) => (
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
                <td className="px-4 py-3 text-right space-x-2">
                  <button
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
                    onClick={() => {
                      if (partner.doc?.downloadUrl) {
                        window.open(partner.doc.downloadUrl, '_blank', 'noopener,noreferrer');
                      } else {
                        window.alert('Agrega "doc.downloadUrl" en Firestore para abrir la verificacion.');
                      }
                    }}
                  >
                    <FileDown size={16} />
                    <span>Verificar</span>
                  </button>
                  <button
                    className="text-xs font-semibold text-amber-700 hover:text-amber-800"
                    onClick={() => handleEdit(partner)}
                  >
                    Editar
                  </button>
                  <button
                    className="text-xs font-semibold text-red-700 hover:text-red-800"
                    onClick={() => handleDelete(partner)}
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
  );
};
