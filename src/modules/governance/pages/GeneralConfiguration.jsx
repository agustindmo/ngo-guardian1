import React, { useState } from 'react';
import { SlidersHorizontal, UserRound, Gavel, Users, Plus, Save, Info, Wallet } from 'lucide-react';

const FRECUENCIAS = [
  'Semanal',
  'Bisemanal',
  'Mensual',
  'Bimensual',
  'Trimestral',
  'Semestral',
  'Anual',
  'Extraordinaria',
];

export const GeneralConfiguration = () => {
  const [periodicidad, setPeriodicidad] = useState({
    asambleas: 'Mensual',
    directorio: 'Bisemanal',
    comites: 'Trimestral',
  });

  const [roles, setRoles] = useState({
    presidente: 'Andrea Torres',
    secretario: 'Maria Gonzalez',
    suplente: 'Carlos Vega',
  });

  const [quorums, setQuorums] = useState([
    {
      id: 'q1',
      decision: 'Reforma de estatutos',
      requerimiento: '75% asistentes y verificacion de socios activos',
      tipo: 'Extraordinaria',
    },
    {
      id: 'q2',
      decision: 'Aprobacion de presupuesto anual',
      requerimiento: '50% + 1 en asamblea',
      tipo: 'Ordinaria',
    },
    {
      id: 'q3',
      decision: 'Eleccion de directiva',
      requerimiento: '60% de votos presentes',
      tipo: 'Ordinaria',
    },
  ]);

  const [quorumForm, setQuorumForm] = useState({
    decision: '',
    requerimiento: '',
    tipo: 'Ordinaria',
  });

  const [socios, setSocios] = useState([
    {
      id: 's1',
      nombre: 'Activos',
      derechos: 'Voto pleno y elegibles para directiva y comisiones.',
      obligaciones: 'Cuotas al dia, asistencia minima y cumplimiento de reglamento.',
    },
    {
      id: 's2',
      nombre: 'Adherentes',
      derechos: 'Voz sin voto, pueden integrar equipos de apoyo.',
      obligaciones: 'Aportes segun acuerdo y declaracion de conflicto de interes.',
    },
    {
      id: 's3',
      nombre: 'Fundadores',
      derechos: 'Voto pleno y voz preferente en reformas estrategicas.',
      obligaciones: 'Custodiar la vision y garantizar traspaso de conocimiento.',
    },
  ]);

  const [sociosForm, setSociosForm] = useState({
    nombre: '',
    derechos: '',
    obligaciones: '',
  });

  const [ingresosTipos, setIngresosTipos] = useState([
    { id: 'ing-1', nombre: 'Cuotas sociales', descripcion: 'Aportes recurrentes de socios' },
    { id: 'ing-2', nombre: 'Servicios', descripcion: 'Consultorias, capacitaciones y soporte tecnico' },
    { id: 'ing-3', nombre: 'Eventos', descripcion: 'Talleres, foros y ferias de recaudacion' },
    { id: 'ing-4', nombre: 'Donaciones', descripcion: 'Aportes sin contraprestacion' },
  ]);

  const [ingresosForm, setIngresosForm] = useState({ nombre: '', descripcion: '' });

  const [lastSaved, setLastSaved] = useState(null);

  const handleQuorumAdd = () => {
    if (!quorumForm.decision || !quorumForm.requerimiento) return;
    setQuorums((prev) => [...prev, { ...quorumForm, id: `q-${Date.now()}` }]);
    setQuorumForm({ decision: '', requerimiento: '', tipo: 'Ordinaria' });
  };

  const handleQuorumEdit = (item) => {
    const decision = window.prompt('Decision', item.decision);
    if (decision === null) return;
    const req = window.prompt('Requerimiento', item.requerimiento) ?? item.requerimiento;
    const tipo = window.prompt('Tipo (Ordinaria/Extraordinaria/Emergencia)', item.tipo) ?? item.tipo;
    setQuorums((prev) => prev.map((q) => (q.id === item.id ? { ...q, decision, requerimiento: req, tipo } : q)));
  };

  const handleQuorumDelete = (item) => {
    if (!window.confirm('¿Eliminar quorum?')) return;
    setQuorums((prev) => prev.filter((q) => q.id !== item.id));
  };

  const handleSocioAdd = () => {
    if (!sociosForm.nombre) return;
    setSocios((prev) => [...prev, { ...sociosForm, id: `s-${Date.now()}` }]);
    setSociosForm({ nombre: '', derechos: '', obligaciones: '' });
  };

  const handleSocioDelete = (item) => {
    if (!window.confirm('¿Eliminar tipo de socio?')) return;
    setSocios((prev) => prev.filter((s) => s.id !== item.id));
  };

  const handleSocioEdit = (item) => {
    const nombre = window.prompt('Nombre de tipo', item.nombre);
    if (nombre === null) return;
    const derechos = window.prompt('Derechos', item.derechos) ?? item.derechos;
    const obligaciones = window.prompt('Obligaciones', item.obligaciones) ?? item.obligaciones;
    setSocios((prev) => prev.map((s) => (s.id === item.id ? { ...s, nombre, derechos, obligaciones } : s)));
  };

  const handleSave = () => {
    setLastSaved(new Date().toLocaleString());
  };

  const handleIngresoAdd = () => {
    if (!ingresosForm.nombre) return;
    setIngresosTipos((prev) => [...prev, { ...ingresosForm, id: `ing-${Date.now()}` }]);
    setIngresosForm({ nombre: '', descripcion: '' });
  };

  const handleIngresoDelete = (item) => {
    if (!window.confirm('¿Eliminar categoria?')) return;
    setIngresosTipos((prev) => prev.filter((ing) => ing.id !== item.id));
  };

  const handleIngresoEdit = (item) => {
    const nombre = window.prompt('Nombre', item.nombre);
    if (nombre === null) return;
    const descripcion = window.prompt('Descripcion', item.descripcion) ?? item.descripcion;
    setIngresosTipos((prev) => prev.map((ing) => (ing.id === item.id ? { ...ing, nombre, descripcion } : ing)));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold uppercase tracking-wide">
            Configuracion general
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">Parametros del gremio</h1>
          <p className="text-gray-500">
            Define periodicidad de sesiones, roles de presidencia/secretaria, quorums por decision y tipos de socios.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors shadow-sm font-semibold"
        >
          <Save size={18} />
          <span>Guardar cambios</span>
        </button>
      </div>

      {lastSaved && (
        <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-lg">
          <Info size={16} />
          <span>Configuracion guardada en memoria: {lastSaved}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-700">
              <SlidersHorizontal size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Temporalidad de sesiones</h2>
              <p className="text-sm text-gray-500">
                Define cada cuanto se convoca a asambleas, directorio y comites segun el reglamento interno.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700">Asambleas Generales</label>
              <select
                value={periodicidad.asambleas}
                onChange={(event) =>
                  setPeriodicidad((prev) => ({ ...prev, asambleas: event.target.value }))
                }
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white"
              >
                {FRECUENCIAS.map((freq) => (
                  <option key={freq} value={freq}>
                    {freq}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700">Directorio</label>
              <select
                value={periodicidad.directorio}
                onChange={(event) =>
                  setPeriodicidad((prev) => ({ ...prev, directorio: event.target.value }))
                }
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white"
              >
                {FRECUENCIAS.map((freq) => (
                  <option key={freq} value={freq}>
                    {freq}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700">Comites / equipos de trabajo</label>
              <select
                value={periodicidad.comites}
                onChange={(event) =>
                  setPeriodicidad((prev) => ({ ...prev, comites: event.target.value }))
                }
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white"
              >
                {FRECUENCIAS.map((freq) => (
                  <option key={freq} value={freq}>
                    {freq}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-xl bg-indigo-50 text-indigo-700">
              <UserRound size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Roles de sesion</h2>
              <p className="text-sm text-gray-500">
                Identifica a quien preside y quien actua como secretario en actas y asambleas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700">Presidente de sesion</label>
              <input
                type="text"
                value={roles.presidente}
                onChange={(event) => setRoles((prev) => ({ ...prev, presidente: event.target.value }))}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                placeholder="Nombre completo"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700">Secretario/a</label>
              <input
                type="text"
                value={roles.secretario}
                onChange={(event) => setRoles((prev) => ({ ...prev, secretario: event.target.value }))}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                placeholder="Nombre completo"
              />
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Suplente / respaldo</label>
              <input
                type="text"
                value={roles.suplente}
                onChange={(event) => setRoles((prev) => ({ ...prev, suplente: event.target.value }))}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                placeholder="Persona que asume en ausencia"
              />
            </div>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-xl bg-amber-50 text-amber-700">
              <Gavel size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Quorums segun decision</h2>
              <p className="text-sm text-gray-500">
                Ajusta porcentajes y condiciones para cada tipo de resolucion del gremio.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {quorums.map((item) => (
              <div key={item.id} className="border border-gray-100 bg-gray-50 rounded-lg px-4 py-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{item.decision}</p>
                    <p className="text-sm text-gray-600 mt-1">{item.requerimiento}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-1 rounded-full">
                      {item.tipo}
                    </span>
                    <button className="text-xs font-semibold text-amber-700" onClick={() => handleQuorumEdit(item)}>Editar</button>
                    <button className="text-xs font-semibold text-red-700" onClick={() => handleQuorumDelete(item)}>Eliminar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-3">
            <p className="text-sm font-semibold text-gray-800">Agregar nuevo quorum</p>
            <input
              type="text"
              value={quorumForm.decision}
              onChange={(event) => setQuorumForm((prev) => ({ ...prev, decision: event.target.value }))}
              placeholder="Decision (ej: Compra de activos)"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <input
              type="text"
              value={quorumForm.requerimiento}
              onChange={(event) => setQuorumForm((prev) => ({ ...prev, requerimiento: event.target.value }))}
              placeholder="Requerimiento (ej: 2/3 de votos presentes)"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <select
              value={quorumForm.tipo}
              onChange={(event) => setQuorumForm((prev) => ({ ...prev, tipo: event.target.value }))}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white"
            >
              <option value="Ordinaria">Ordinaria</option>
              <option value="Extraordinaria">Extraordinaria</option>
              <option value="Emergencia">Emergencia</option>
            </select>
            <button
              type="button"
              onClick={handleQuorumAdd}
              className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
            >
              <Plus size={16} />
              <span>Agregar</span>
            </button>
          </div>
        </section>

        <section className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700">
              <Users size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Tipos de socios</h2>
              <p className="text-sm text-gray-500">
                Define derechos y consideraciones particulares: activos, adherentes, fundadores u otros.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {socios.map((item) => (
              <div key={item.id} className="border border-gray-100 rounded-lg p-4 bg-gray-50">
                <div className="space-y-1">
                  <p className="font-semibold text-gray-900">{item.nombre}</p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Derechos:</span> {item.derechos}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Obligaciones:</span> {item.obligaciones}
                  </p>
                  <div className="flex gap-3 text-xs font-semibold text-gray-700">
                    <button className="text-amber-700" onClick={() => handleSocioEdit(item)}>Editar</button>
                    <button className="text-red-700" onClick={() => handleSocioDelete(item)}>Eliminar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-3">
            <p className="text-sm font-semibold text-gray-800">Agregar tipo de socio</p>
            <input
              type="text"
              value={sociosForm.nombre}
              onChange={(event) => setSociosForm((prev) => ({ ...prev, nombre: event.target.value }))}
              placeholder="Nombre (ej: Honorario)"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <textarea
              rows={2}
              value={sociosForm.derechos}
              onChange={(event) => setSociosForm((prev) => ({ ...prev, derechos: event.target.value }))}
              placeholder="Derechos principales"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <textarea
              rows={2}
              value={sociosForm.obligaciones}
              onChange={(event) => setSociosForm((prev) => ({ ...prev, obligaciones: event.target.value }))}
              placeholder="Obligaciones o condiciones"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <button
              type="button"
              onClick={handleSocioAdd}
              className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
            >
              <Plus size={16} />
              <span>Agregar</span>
            </button>
          </div>
        </section>

        <section className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-xl bg-amber-50 text-amber-700">
              <Wallet size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Tipos de servicios e ingresos</h2>
              <p className="text-sm text-gray-500">
                Configura las categorias de ingreso (servicios, cuotas, eventos, donaciones) usadas en finanzas.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {ingresosTipos.map((item) => (
              <div key={item.id} className="border border-gray-100 rounded-lg p-4 bg-gray-50">
                <p className="font-semibold text-gray-900">{item.nombre}</p>
                <p className="text-sm text-gray-600">{item.descripcion}</p>
                <div className="flex gap-3 text-xs font-semibold text-gray-700 mt-2">
                  <button className="text-amber-700" onClick={() => handleIngresoEdit(item)}>Editar</button>
                  <button className="text-red-700" onClick={() => handleIngresoDelete(item)}>Eliminar</button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-3">
            <p className="text-sm font-semibold text-gray-800">Agregar categoria</p>
            <input
              type="text"
              value={ingresosForm.nombre}
              onChange={(event) => setIngresosForm((prev) => ({ ...prev, nombre: event.target.value }))}
              placeholder="Ej: Patrocinios"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <textarea
              rows={2}
              value={ingresosForm.descripcion}
              onChange={(event) => setIngresosForm((prev) => ({ ...prev, descripcion: event.target.value }))}
              placeholder="Descripcion breve"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <button
              type="button"
              onClick={handleIngresoAdd}
              className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
            >
              <Plus size={16} />
              <span>Agregar</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
