import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UploadCloud,
  FileDown,
  Layers,
  Users,
  ClipboardList,
  Clock3,
  FolderClock,
  Settings2,
  BookOpen,
  FileText,
  ClipboardCheck,
} from 'lucide-react';
import clsx from 'clsx';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../../core/firebase/firebase';
import { useCollection } from '../../../core/firebase/useCollection';

const TEMPORALIDAD_BASE = {
  asambleas: 'Mensual',
  directorio: 'Bisemanal',
};

const statusBadgeStyles = {
  Vigente: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Borrador: 'bg-amber-50 text-amber-700 border-amber-200',
  Historico: 'bg-slate-50 text-slate-700 border-slate-200',
  Default: 'bg-gray-50 text-gray-600 border-gray-200',
};

const COLLECTION_MAP = {
  estatutos: 'governance_estatutos',
  directiva: 'governance_directiva',
  actasGenerales: 'governance_actas_generales',
  actasDirectorio: 'governance_actas_directorio',
  actasComisiones: 'governance_actas_comisiones',
  manuales: 'governance_manuales',
  otrosLegales: 'governance_otros',
};

const DocumentCard = ({ section, items, onUpload, onEdit, onDelete, onDownload }) => {
  const inputId = `upload-${section.key}`;

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 space-y-4">
      <div className="flex justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className={clsx('p-3 rounded-xl shrink-0', section.iconBg)}>
            <section.icon size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{section.label}</p>
            <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
            <p className="text-sm text-gray-500">{section.description}</p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span className="text-xs text-gray-500">Archivos: {items.length}</span>
          <label
            htmlFor={inputId}
            className="inline-flex items-center gap-2 px-3 py-2 bg-brand-50 text-brand-700 border border-brand-100 rounded-lg text-sm font-semibold cursor-pointer hover:bg-brand-100 transition-colors"
          >
            <UploadCloud size={16} />
            <span>Subir</span>
          </label>
          <input
            id={inputId}
            type="file"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                onUpload(section.key, file);
                event.target.value = '';
              }
            }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {items.map((doc) => (
          <div
            key={doc.id}
            className="flex items-start justify-between rounded-lg border border-gray-100 bg-gray-50 px-4 py-3"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-gray-900">{doc.title}</p>
                {doc.version && (
                  <span className="text-xs px-2 py-0.5 rounded-full border border-gray-200 bg-white text-gray-700">
                    v{doc.version}
                  </span>
                )}
                {doc.period && (
                  <span className="text-xs px-2 py-0.5 rounded-full border border-gray-200 bg-white text-gray-700">
                    {doc.period}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500">
                Folio {doc.sequence.toString().padStart(2, '0')} • {doc.date} • {doc.fileName}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {doc.status && (
                <span
                  className={clsx(
                    'text-xs px-2 py-1 rounded-full border font-semibold',
                    statusBadgeStyles[doc.status] ?? statusBadgeStyles.Default
                  )}
                >
                  {doc.status}
                </span>
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onDownload(section.key, doc)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  <FileDown size={16} />
                  <span>Descargar</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEdit(section.key, doc)}
                  className="text-xs font-semibold text-amber-700 hover:text-amber-800"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(section.key, doc)}
                  className="text-xs font-semibold text-red-700 hover:text-red-800"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-sm text-gray-500 bg-gray-50 border border-dashed border-gray-200 rounded-lg px-4 py-6 text-center">
            No hay documentos cargados aun.
          </div>
        )}
      </div>
    </div>
  );
};

export const GovernanceDashboard = () => {
  const navigate = useNavigate();
  const [temporalidad] = useState(TEMPORALIDAD_BASE);
  const [documents, setDocuments] = useState({
    estatutos: [],
    directiva: [],
    actasGenerales: [],
    actasDirectorio: [],
    actasComisiones: [],
    manuales: [],
    otrosLegales: [],
  });
  const [refreshDocs, setRefreshDocs] = useState(0);

  const estatutosData = useCollection(COLLECTION_MAP.estatutos, { orderByField: 'sequence', direction: 'desc', refreshKey: refreshDocs });
  const directivaData = useCollection(COLLECTION_MAP.directiva, { orderByField: 'sequence', direction: 'desc', refreshKey: refreshDocs });
  const actasGeneralesData = useCollection(COLLECTION_MAP.actasGenerales, { orderByField: 'sequence', direction: 'desc', refreshKey: refreshDocs });
  const actasDirectorioData = useCollection(COLLECTION_MAP.actasDirectorio, { orderByField: 'sequence', direction: 'desc', refreshKey: refreshDocs });
  const actasComisionesData = useCollection(COLLECTION_MAP.actasComisiones, { orderByField: 'sequence', direction: 'desc', refreshKey: refreshDocs });
  const manualesData = useCollection(COLLECTION_MAP.manuales, { orderByField: 'sequence', direction: 'desc', refreshKey: refreshDocs });
  const otrosLegalesData = useCollection(COLLECTION_MAP.otrosLegales, { orderByField: 'sequence', direction: 'desc', refreshKey: refreshDocs });

  useEffect(() => {
    setDocuments({
      estatutos: estatutosData.data ?? [],
      directiva: directivaData.data ?? [],
      actasGenerales: actasGeneralesData.data ?? [],
      actasDirectorio: actasDirectorioData.data ?? [],
      actasComisiones: actasComisionesData.data ?? [],
      manuales: manualesData.data ?? [],
      otrosLegales: otrosLegalesData.data ?? [],
    });
  }, [
    estatutosData.data,
    directivaData.data,
    actasGeneralesData.data,
    actasDirectorioData.data,
    actasComisionesData.data,
    manualesData.data,
    otrosLegalesData.data,
  ]);

  const isLoading =
    estatutosData.loading ||
    directivaData.loading ||
    actasGeneralesData.loading ||
    actasDirectorioData.loading ||
    actasComisionesData.loading ||
    manualesData.loading ||
    otrosLegalesData.loading;

  const sections = useMemo(
    () => [
      {
        key: 'estatutos',
        title: 'Estatutos',
        label: 'Versionado y reformas',
        description: 'Respalda cada reforma estatutaria con control de versiones posteriores.',
        icon: Layers,
        iconBg: 'bg-blue-50 text-blue-700',
      },
      {
        key: 'directiva',
        title: 'Directiva',
        label: 'Periodos y actas de posesion',
        description: 'Designaciones y renovaciones de la directiva con historico de periodos.',
        icon: Users,
        iconBg: 'bg-indigo-50 text-indigo-700',
      },
      {
        key: 'manuales',
        title: 'Manuales, codigos y guias',
        label: 'Operacion y compliance',
        description: 'Politicas internas, protocolos y guias operativas vigentes.',
        icon: BookOpen,
        iconBg: 'bg-purple-50 text-purple-700',
      },
      {
        key: 'actasGenerales',
        title: 'Actas de Asambleas Generales',
        label: 'Secuencia continua',
        description: `Ordenadas segun la temporalidad definida (${temporalidad.asambleas}).`,
        icon: ClipboardList,
        iconBg: 'bg-teal-50 text-teal-700',
      },
      {
        key: 'actasDirectorio',
        title: 'Actas de Directorio',
        label: 'Seguimiento del directorio',
        description: `Secuencia continua (${temporalidad.directorio}) con respaldo de cada sesion.`,
        icon: FolderClock,
        iconBg: 'bg-amber-50 text-amber-700',
      },
      {
        key: 'actasComisiones',
        title: 'Actas de Comisiones',
        label: 'Comites y equipos',
        description: 'Registro por cada comision (auditoria, riesgos, etica, etc.).',
        icon: ClipboardCheck,
        iconBg: 'bg-green-50 text-green-700',
      },
      {
        key: 'otrosLegales',
        title: 'Otros documentos legales',
        label: 'Respaldo normativo',
        description: 'Reglamentos, acuerdos y resoluciones especiales.',
        icon: FileText,
        iconBg: 'bg-gray-50 text-gray-700',
      },
    ],
    [temporalidad.asambleas, temporalidad.directorio]
  );

  const getNextSequence = (list) =>
    list.reduce((max, doc) => Math.max(max, doc.sequence ?? 0), 0) + 1;

  const handleUpload = async (type, file) => {
    const today = new Date().toISOString().split('T')[0];

    const nextSequence = getNextSequence(documents[type] ?? []);
    const baseDoc = {
      sequence: nextSequence,
      date: today,
      fileName: file.name,
    };

    let newDoc = baseDoc;

    if (type === 'estatutos') {
      newDoc = {
        ...baseDoc,
        title: `Estatutos ${nextSequence}`,
        version: nextSequence.toFixed(1),
        status: 'Borrador',
      };
    } else if (type === 'directiva') {
      const currentYear = new Date().getFullYear();
      newDoc = {
        ...baseDoc,
        title: `Directiva ${currentYear}-${currentYear + 2}`,
        version: `${nextSequence}`,
        status: 'Vigente',
      };
    } else if (type === 'actasGenerales') {
      newDoc = {
        ...baseDoc,
        title: `Acta Asamblea #${nextSequence}`,
        period: temporalidad.asambleas,
      };
    } else if (type === 'actasDirectorio') {
      newDoc = {
        ...baseDoc,
        title: `Acta Directorio #${nextSequence}`,
        period: temporalidad.directorio,
      };
    } else if (type === 'actasComisiones') {
      newDoc = {
        ...baseDoc,
        title: `Acta Comision #${nextSequence}`,
        period: 'Mensual',
      };
    } else if (type === 'manuales') {
      newDoc = {
        ...baseDoc,
        title: `Manual/Guia ${nextSequence}`,
        version: '1.0',
        status: 'Borrador',
      };
    } else if (type === 'otrosLegales') {
      newDoc = {
        ...baseDoc,
        title: `Documento Legal ${nextSequence}`,
        status: 'Borrador',
      };
    }

    const collectionPath = COLLECTION_MAP[type];
    if (collectionPath) {
      try {
        const docRef = await addDoc(collection(db, collectionPath), newDoc);
        setDocuments((prev) => ({
          ...prev,
          [type]: [{ id: docRef.id, ...newDoc }, ...prev[type]],
        }));
        setRefreshDocs((prev) => prev + 1);
      } catch (e) {
        window.alert('No se pudo guardar en Firestore. Revisa la configuracion de seguridad.');
      }
    }
  };

  const handleEdit = async (type, docItem) => {
    const path = COLLECTION_MAP[type];
    if (!path || !docItem.id) return;
    const newTitle = window.prompt('Titulo', docItem.title ?? '');
    if (newTitle === null) return;
    const newStatus = window.prompt('Estado (Vigente/Borrador/Historico)', docItem.status ?? '') ?? docItem.status;
    try {
      await updateDoc(doc(db, path, docItem.id), {
        title: newTitle || docItem.title,
        status: newStatus || docItem.status,
      });
    } catch (e) {
      // optional: handle error
    }
  };

  const handleDelete = async (type, docItem) => {
    const path = COLLECTION_MAP[type];
    if (!path || !docItem.id) return;
    const confirmDelete = window.confirm('¿Eliminar este documento?');
    if (!confirmDelete) return;
    try {
      await deleteDoc(doc(db, path, docItem.id));
      setRefreshDocs((prev) => prev + 1);
    } catch (e) {
      // optional: handle error
    }
  };

  const handleDownload = (type, docItem) => {
    if (docItem.downloadUrl) {
      window.open(docItem.downloadUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.alert('No hay enlace de descarga. Agrega el campo "downloadUrl" en Firestore para este documento.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold uppercase tracking-wide">
            Gestion documental
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Documentos legales y operativos del gremio</h1>
          <p className="text-gray-500">
            Carga, resguarda y descarga las piezas clave: estatutos, directiva, actas, manuales, codigos, guias y otros
            documentos legales con versionado y secuencia continua.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-gray-700">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
              <Clock3 size={14} className="text-gray-500" />
              Asambleas: {temporalidad.asambleas}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
              <Clock3 size={14} className="text-gray-500" />
              Directorio: {temporalidad.directorio}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/settings')}
          className="inline-flex items-center gap-2 self-start bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors shadow-sm font-semibold"
        >
          <Settings2 size={18} />
          <span>Configurar temporalidad</span>
        </button>
      </div>

      {isLoading && (
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-600">
          Cargando documentos desde Firebase...
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {sections.map((section) => (
          <DocumentCard
            key={section.key}
            section={section}
            items={documents[section.key] ?? []}
            onUpload={handleUpload}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDownload={handleDownload}
          />
        ))}
      </div>
    </div>
  );
};
