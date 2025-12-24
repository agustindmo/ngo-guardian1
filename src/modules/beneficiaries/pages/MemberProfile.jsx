import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, User, Shield, History, 
  Download, Edit2, AlertTriangle, CheckSquare 
} from 'lucide-react';

export const MemberProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Datos simulados del socio
  const member = {
    name: 'Maria González',
    idType: 'Cédula',
    idNumber: '0928374651',
    nationality: 'Ecuatoriana', // Requisito del Art 12, Decreto 191
    role: 'Secretaria del Directorio',
    type: 'Socio (Miembro)',
    joinDate: '2020-05-10',
    status: 'Activo',
    email: 'maria.g@fundacion.org',
    phone: '+593 99 123 4567',
    compliance: {
      ethicsSigned: true, // Requisito BASC y Decreto
      ethicsDate: '2024-01-15',
      conflictOfInterest: false,
      backgroundCheck: true, // Requisito BASC para cargos críticos
    },
    suios: {
        registered: true,
        lastReportDate: '2024-01-20'
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Cabecera */}
      <div className="flex items-center gap-4">
        <button 
            onClick={() => navigate(-1)} 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 cursor-pointer"
        >
            <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{member.name}</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">{member.idNumber}</span>
                <span>•</span>
                <span>{member.role}</span>
            </div>
        </div>
        <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm cursor-pointer">
            <Edit2 size={16} />
            Editar Perfil
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna Principal: Información */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Información Personal */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                    <User className="text-brand-600" size={20} />
                    <h2 className="font-bold text-gray-800">Información Personal y Legal</h2>
                </div>
                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                    <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase">Nombre Completo</label>
                        <p className="text-gray-900 font-medium">{member.name}</p>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase">Nacionalidad</label>
                        <p className="text-gray-900 font-medium">{member.nationality}</p>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase">Tipo Documento</label>
                        <p className="text-gray-900 font-medium">{member.idType}</p>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase">Número Identificación</label>
                        <p className="text-gray-900 font-medium font-mono">{member.idNumber}</p>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase">Correo Electrónico</label>
                        <p className="text-gray-900 font-medium">{member.email}</p>
                    </div>
                </div>
            </div>

            {/* Historial SUIOS (Registro Obligatorio) */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                    <History className="text-orange-600" size={20} />
                    <h2 className="font-bold text-gray-800">Historial de Reportes SUIOS</h2>
                </div>
                <div className="space-y-4">
                    <div className="flex items-start gap-4">
                        <div className="min-w-[100px] text-sm text-gray-500 pt-0.5">20 Ene, 2024</div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">Registro en Nueva Directiva</p>
                            <p className="text-xs text-gray-500">Trámite #SUIOS-2024-001 • Aprobado</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="min-w-[100px] text-sm text-gray-500 pt-0.5">10 May, 2020</div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">Inclusión Inicial</p>
                            <p className="text-xs text-gray-500">Admisión de Miembros</p>
                        </div>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <button className="text-brand-600 text-sm font-medium hover:underline flex items-center gap-1 cursor-pointer">
                        <Download size={14} /> Descargar Certificado de Cumplimiento
                    </button>
                </div>
            </div>
        </div>

        {/* Columna Lateral: Cumplimiento */}
        <div className="space-y-6">
            
            {/* Estado de Integridad */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                    <Shield className="text-emerald-600" size={20} />
                    <h2 className="font-bold text-gray-800">Control de Integridad</h2>
                </div>
                
                <ul className="space-y-4">
                    <li className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-900">Código de Ética</p>
                            <p className="text-xs text-gray-500">Req. Decreto 191</p>
                        </div>
                        {member.compliance.ethicsSigned ? (
                            <CheckSquare className="text-emerald-500" size={20} />
                        ) : (
                            <AlertTriangle className="text-amber-500" size={20} />
                        )}
                    </li>
                    <li className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-900">Conflicto de Interés</p>
                            <p className="text-xs text-gray-500">Declaración Anual</p>
                        </div>
                        <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded text-gray-600">
                            Ninguno
                        </span>
                    </li>
                    <li className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-900">Antecedentes</p>
                            <p className="text-xs text-gray-500">Cargo Crítico (BASC)</p>
                        </div>
                        <span className="text-xs font-medium px-2 py-1 bg-emerald-50 text-emerald-700 rounded border border-emerald-100">
                            Verificado
                        </span>
                    </li>
                </ul>
            </div>

            {/* Acciones de Gobernanza */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <h3 className="text-xs font-bold text-slate-500 uppercase mb-3">Acciones de Gobernanza</h3>
                <div className="space-y-2">
                    <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-white hover:shadow-sm rounded transition-all cursor-pointer">
                        Cambio de Rol / Ascenso
                    </button>
                    <button className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 hover:shadow-sm rounded transition-all cursor-pointer">
                        Registrar Exclusión (Salida)
                    </button>
                    <p className="text-xs text-gray-400 mt-2 px-1">
                        *Las exclusiones deben reportarse al SUIOS en un plazo de 15 días.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};