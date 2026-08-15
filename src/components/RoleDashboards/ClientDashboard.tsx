import React from 'react';
import {
  PlusCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Layers,
  Sparkles,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RequestStatus } from '../../types';

export const ClientDashboard: React.FC = () => {
  const {
    currentUser,
    requests,
    setIsRequestModalOpen,
    setSelectedRequestForDetail,
  } = useApp();

  // Filter requests for the current client or show all if demo
  const myRequests = requests.filter(
    (r) => r.clientEmail === currentUser.email || currentUser.role === 'cliente'
  );

  const statusBadges: Record<RequestStatus, { label: string; bg: string; text: string; icon: any }> = {
    necesidad: { label: '1. Necesidad Recibida', bg: 'bg-blue-100', text: 'text-blue-800', icon: Clock },
    solucion_tecnica: { label: '2. En Evaluación Técnica', bg: 'bg-sky-100', text: 'text-sky-800', icon: Layers },
    abastecimiento: { label: '3. En Asignación de Stock', bg: 'bg-amber-100', text: 'text-amber-800', icon: AlertCircle },
    calidad: { label: '4. En Control Calidad', bg: 'bg-indigo-100', text: 'text-indigo-800', icon: ShieldCheck },
    servicio: { label: '5. En Despacho / Obra', bg: 'bg-purple-100', text: 'text-purple-800', icon: Sparkles },
    completado: { label: '✅ Finalizado con Garantía', bg: 'bg-emerald-100', text: 'text-emerald-800', icon: CheckCircle2 },
  };

  return (
    <div className="space-y-6 text-left">
      {/* Top Banner / Welcome */}
      <div className="bg-gradient-to-r from-[#1B2A6B] to-[#142154] text-white p-6 sm:p-8 rounded-3xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold text-[#2FAE6D] uppercase tracking-wider">
            Portal de Clientes & Obras
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Bienvenido, {currentUser.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            {currentUser.company} • Monitorea en tiempo real tus cálculos de material, cotizaciones y certificados.
          </p>
        </div>

        <button
          id="client-new-proj-btn"
          onClick={() => setIsRequestModalOpen(true)}
          className="bg-[#2FAE6D] hover:bg-[#26975d] text-white px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Cotizar Nuevo Proyecto</span>
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-bold text-slate-400 uppercase">Proyectos Registrados</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{myRequests.length}</p>
          <p className="text-[11px] text-slate-500 mt-1">Con cálculo técnico automatizado</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-bold text-slate-400 uppercase">En Proceso de Despacho</p>
          <p className="text-2xl font-black text-[#1B2A6B] mt-1">
            {myRequests.filter((r) => r.status !== 'completado').length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Con reserva de lote activa</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-bold text-slate-400 uppercase">Garantías Certificadas</p>
          <p className="text-2xl font-black text-[#2FAE6D] mt-1">
            {myRequests.filter((r) => r.status === 'completado').length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Pólizas vigentes de fábrica</p>
        </div>
      </div>

      {/* Active Projects List */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Mis Solicitudes y Obras</h3>
            <p className="text-xs text-slate-500">Haz clic en cualquier proyecto para ver el avance en las 5 fases.</p>
          </div>
        </div>

        {myRequests.length === 0 ? (
          <div className="p-10 border border-dashed border-slate-200 rounded-2xl text-center space-y-3">
            <p className="text-sm font-semibold text-slate-600">No tienes proyectos registrados aún</p>
            <button
              onClick={() => setIsRequestModalOpen(true)}
              className="px-4 py-2 bg-[#2FAE6D] text-white rounded-xl text-xs font-bold"
            >
              Crear primera solicitud
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {myRequests.map((req) => {
              const badge = statusBadges[req.status] || statusBadges.necesidad;
              const BadgeIcon = badge.icon;
              return (
                <div
                  key={req.id}
                  id={`client-req-card-${req.requestNumber}`}
                  onClick={() => setSelectedRequestForDetail(req)}
                  className="p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-[#1B2A6B] bg-slate-50/50 hover:bg-white transition-all shadow-2xs hover:shadow-md cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-xs text-[#1B2A6B] bg-blue-100 px-2 py-0.5 rounded-lg border border-blue-200">
                        {req.requestNumber}
                      </span>
                      <h4 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-[#1B2A6B] transition-colors">
                        {req.projectName}
                      </h4>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${badge.bg} ${badge.text}`}>
                        <BadgeIcon className="w-3 h-3" />
                        {badge.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                      <span><strong>Producto:</strong> {req.recommendedProductName}</span>
                      <span>• <strong>Área:</strong> {req.areaSqMeters} m² ({req.gallonsNeeded} Gal)</span>
                      <span>• <strong>Ciudad:</strong> {req.city}</span>
                      <span>• <strong>Fecha:</strong> {req.createdAt}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-200">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Valor Estimado</span>
                      <p className="text-base font-black text-[#1B2A6B]">
                        ${(req.technicalEvaluation?.quotedTotalCOP || req.estimatedPriceCOP).toLocaleString('es-CO')}
                      </p>
                    </div>

                    <button className="px-3.5 py-2 bg-slate-200 group-hover:bg-[#1B2A6B] group-hover:text-white rounded-xl text-xs font-bold text-slate-700 transition-colors flex items-center gap-1">
                      <span>Ver Trazabilidad</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
