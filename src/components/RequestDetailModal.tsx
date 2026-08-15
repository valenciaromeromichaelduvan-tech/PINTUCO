import React, { useState } from 'react';
import {
  X,
  FileText,
  Sliders,
  Package,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Download,
  Building2,
  Calendar,
  Layers,
  Sparkles,
  ShieldCheck,
  UserCheck,
  Award,
  Star,
  Printer,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WORKFLOW_STAGES } from '../data/initialData';
import { RequestStatus } from '../types';

export const RequestDetailModal: React.FC = () => {
  const {
    selectedRequestForDetail,
    setSelectedRequestForDetail,
    currentUser,
    approveTechnicalEvaluation,
    allocateInventoryToRequest,
    submitQualityInspection,
    updateServicePostSale,
    inventory,
  } = useApp();

  const [techNotes, setTechNotes] = useState('Especificación técnica validada conforme a norma NTC 1335. Se recomienda dos manos de aplicación.');
  const [discountPercent, setDiscountPercent] = useState<number>(8);

  const [selectedBatch, setSelectedBatch] = useState('LOT-2026-VIN-8821');
  const [warehouseZone, setWarehouseZone] = useState('Bodega Central - Pasillo A-04');

  // Quality inspection state
  const [viscosityKU, setViscosityKU] = useState<number>(101);
  const [opacityPercent, setOpacityPercent] = useState<number>(99.2);
  const [qualityObs, setQualityObs] = useState('Lote conforme a especificación técnica. Excelente nivelación.');

  // Service post sale
  const [satisfactionRating, setSatisfactionRating] = useState<number>(5);
  const [clientFeedback, setClientFeedback] = useState('Excelente adherencia y cubrimiento en la obra.');

  if (!selectedRequestForDetail) return null;

  const req = selectedRequestForDetail;

  const stageOrder: RequestStatus[] = [
    'necesidad',
    'solucion_tecnica',
    'abastecimiento',
    'calidad',
    'servicio',
    'completado',
  ];

  const currentStageIndex = stageOrder.indexOf(req.status);

  // Commercial total computation
  const calculatedSubtotal = req.estimatedPriceCOP;
  const discountAmount = Math.round(calculatedSubtotal * (discountPercent / 100));
  const finalQuotedTotal = calculatedSubtotal - discountAmount;

  // Handle Commercial Approval
  const handleApproveTech = () => {
    approveTechnicalEvaluation(req.id, {
      notes: techNotes,
      discountPercent: Number(discountPercent) || 0,
      quotedTotal: finalQuotedTotal,
    });
  };

  // Handle Warehouse Allocation
  const handleAllocateStock = () => {
    allocateInventoryToRequest(req.id, selectedBatch, warehouseZone);
  };

  // Handle Quality Inspection
  const handleQualitySubmit = () => {
    submitQualityInspection(req.id, {
      inspectorName: currentUser.name,
      inspectionDate: new Date().toISOString().replace('T', ' ').slice(0, 16),
      viscosityPassed: true,
      viscosityValueKU: viscosityKU,
      opacityPassed: true,
      opacityPercent,
      dryingTimePassed: true,
      colorMatchPassed: true,
      packagingSealPassed: true,
      approvedForDispatch: true,
      certificateNumber: `CERT-CAL-2026-${Math.floor(Math.random() * 900 + 100)}`,
      observations: qualityObs,
    });
  };

  // Handle Complete Service & Guarantee
  const handleFinishService = () => {
    updateServicePostSale(req.id, {
      clientSatisfactionRating: satisfactionRating,
      feedbackNotes: clientFeedback,
      deliveredDate: new Date().toISOString().replace('T', ' ').slice(0, 16),
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95">
        {/* Modal Top Header */}
        <div className="bg-[#142154] text-white p-5 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1B2A6B] border border-white/20 text-[#2FAE6D] flex items-center justify-center font-extrabold text-sm shadow-md">
              {req.requestNumber}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-xl font-bold text-white leading-tight">
                  {req.projectName}
                </h2>
                <span className="text-[10px] bg-[#2FAE6D] text-white font-bold px-2 py-0.5 rounded-full capitalize">
                  {req.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {req.clientName} ({req.clientCompany}) • Canal: <span className="uppercase font-semibold">{req.channel}</span> • Creada: {req.createdAt}
              </p>
            </div>
          </div>
          <button
            id="close-detail-modal-btn"
            onClick={() => setSelectedRequestForDetail(null)}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 5 Stages Visual Timeline Progress Tracker */}
        <div className="bg-slate-100 p-4 border-b border-slate-200">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
            {WORKFLOW_STAGES.map((stg, idx) => {
              const isPassed = currentStageIndex > idx;
              const isCurrent = currentStageIndex === idx || (stg.id === 'calidad' && req.status === 'completado');

              return (
                <div
                  key={stg.id}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                    isCurrent
                      ? 'bg-[#1B2A6B] text-white border-[#1B2A6B] shadow-sm font-bold'
                      : isPassed
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200 font-semibold'
                      : 'bg-white text-slate-400 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    {isPassed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2FAE6D]" />
                    ) : (
                      <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center ${isCurrent ? 'bg-[#2FAE6D] text-white font-bold' : 'bg-slate-200 text-slate-600'}`}>
                        {stg.number}
                      </span>
                    )}
                    <span className="text-[11px] truncate">{stg.title.split(' ')[0]}</span>
                  </div>
                  <span className="text-[9px] opacity-80 truncate">{stg.subtitle}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-5 sm:p-8 flex-1 space-y-6 text-left">
          {/* Main Grid: Request Summary & Technical Specs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Technical requirement summary */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-[#1B2A6B]" />
                Especificación Técnica
              </h4>
              <p className="text-sm font-bold text-slate-900">{req.recommendedProductName}</p>
              <div className="text-xs text-slate-600 space-y-1">
                <p>• <strong>Superficie:</strong> <span className="capitalize">{req.surfaceType.replace('_', ' ')}</span> ({req.areaSqMeters} m²)</p>
                <p>• <strong>Ambiente:</strong> <span className="capitalize">{req.environment.replace('_', ' ')}</span></p>
                <p>• <strong>Acabado:</strong> <span className="capitalize">{req.finish.replace('_', ' ')}</span></p>
                <p className="flex items-center gap-1.5">
                  • <strong>Color:</strong>
                  <span className="w-3 h-3 rounded-full border border-slate-300 inline-block" style={{ backgroundColor: req.selectedColorHex }} />
                  <span>{req.selectedColorName}</span>
                </p>
              </div>
            </div>

            {/* Calculated Materials */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Package className="w-3.5 h-3.5 text-[#2FAE6D]" />
                Cálculo de Materiales
              </h4>
              <div className="text-xs space-y-1.5">
                <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200">
                  <span className="text-slate-600">Total Galones:</span>
                  <span className="font-extrabold text-[#1B2A6B] text-sm">{req.gallonsNeeded} Gal</span>
                </div>
                <p className="text-slate-600">
                  • <strong>Presentación:</strong> {req.suggestedBuckets > 0 ? `${req.suggestedBuckets} Cuñete(s) (5 Gal)` : ''} {req.suggestedIndividualGallons > 0 ? `+ ${req.suggestedIndividualGallons} Gal` : ''}
                </p>
                <p className="text-slate-600">
                  • <strong>Imprimante/Sellador:</strong> {req.primerRequiredGallons > 0 ? `${req.primerRequiredGallons} Gal Sellomax` : 'No requerido'}
                </p>
                <p className="text-slate-600">• <strong>Manos:</strong> {req.recommendedCoats} recomendadas</p>
              </div>
            </div>

            {/* Commercial & Financial status */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-indigo-600" />
                Valor y Cotización
              </h4>
              <p className="text-xl font-extrabold text-[#1B2A6B]">
                ${(req.technicalEvaluation?.quotedTotalCOP || req.estimatedPriceCOP).toLocaleString('es-CO')}{' '}
                <span className="text-xs font-normal text-slate-500">COP</span>
              </p>
              <div className="text-xs text-slate-600 space-y-1">
                {req.technicalEvaluation ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 font-bold px-2 py-0.5 rounded-md text-[11px]">
                    <CheckCircle2 className="w-3 h-3" /> Cotización Aprobada ({req.technicalEvaluation.discountPercent}% Dcto)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-100 font-bold px-2 py-0.5 rounded-md text-[11px]">
                    <AlertTriangle className="w-3 h-3" /> Pendiente de Aprobación Técnica
                  </span>
                )}
                <p className="text-[11px] text-slate-500 mt-1">Plazo de entrega: {req.urgencyDays} días hábiles</p>
              </div>
            </div>
          </div>

          {/* DYNAMIC ROLE WORKFLOW ACTIONS */}
          <div className="border-t border-slate-200 pt-6 space-y-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#2FAE6D]" />
              Gestión Interactiva de la Solicitud (Rol: {currentUser.role})
            </h3>

            {/* 1. COMMERCIAL MODULE ACTION */}
            {(!req.technicalEvaluation?.isApproved || currentUser.role === 'asesor_comercial') && (
              <div className="bg-sky-50/70 p-5 rounded-2xl border border-sky-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center font-bold text-sm">
                      <Sliders className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-sky-950">Módulo Técnico & Comercial</h4>
                      <p className="text-xs text-sky-700">Validación de formulación y emisión de cotización formal.</p>
                    </div>
                  </div>
                  {req.technicalEvaluation?.isApproved && (
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Aprobado por {req.technicalEvaluation.evaluatedBy}
                    </span>
                  )}
                </div>

                {!req.technicalEvaluation?.isApproved ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-sky-900 mb-1">Notas Técnicas del Asesor:</label>
                      <textarea
                        rows={2}
                        value={techNotes}
                        onChange={(e) => setTechNotes(e.target.value)}
                        className="w-full p-2.5 bg-white border border-sky-200 rounded-xl text-xs text-slate-800 focus:ring-1 focus:ring-sky-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                      <div>
                        <label className="block text-xs font-bold text-sky-900 mb-1">Descuento Comercial (%)</label>
                        <input
                          type="number"
                          min="0"
                          max="30"
                          value={discountPercent}
                          onChange={(e) => setDiscountPercent(Number(e.target.value))}
                          className="w-full p-2 bg-white border border-sky-200 rounded-xl text-xs font-bold text-slate-800"
                        />
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] text-slate-500 block">Total Cotizado con Descuento:</span>
                        <span className="text-base font-extrabold text-[#1B2A6B]">
                          ${finalQuotedTotal.toLocaleString('es-CO')} COP
                        </span>
                      </div>
                    </div>

                    <button
                      id="approve-tech-btn"
                      type="button"
                      onClick={handleApproveTech}
                      className="w-full sm:w-auto bg-[#1B2A6B] hover:bg-[#152254] text-white px-6 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2FAE6D]" />
                      <span>Aprobar Evaluación Técnica y Generar Cotización</span>
                    </button>
                  </div>
                ) : (
                  <div className="bg-white p-3.5 rounded-xl border border-sky-100 text-xs space-y-1.5">
                    <p><strong>Observaciones Técnicas:</strong> {req.technicalEvaluation.technicalNotes}</p>
                    <p><strong>Fecha de Evaluación:</strong> {req.technicalEvaluation.evaluationDate}</p>
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-900 bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-200 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Imprimir Cotización PDF</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. INVENTORY ALLOCATION MODULE */}
            {(req.status === 'abastecimiento' || req.inventoryAllocation || currentUser.role === 'bodega_inventario') && (
              <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold text-sm">
                      <Package className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-amber-950">Módulo de Abastecimiento & Inventario</h4>
                      <p className="text-xs text-amber-700">Reserva de lote de fábrica y verificación de stock disponible.</p>
                    </div>
                  </div>
                  {req.inventoryAllocation && (
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Lote Asignado: {req.inventoryAllocation.batchNumber}
                    </span>
                  )}
                </div>

                {!req.inventoryAllocation ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-amber-900 mb-1">Seleccionar Lote Disponible:</label>
                        <select
                          value={selectedBatch}
                          onChange={(e) => setSelectedBatch(e.target.value)}
                          className="w-full p-2 bg-white border border-amber-200 rounded-xl text-xs font-bold text-slate-800"
                        >
                          <option value="LOT-2026-VIN-8821">LOT-2026-VIN-8821 (Fábrica Medellín)</option>
                          <option value="LOT-2026-VIN-8840">LOT-2026-VIN-8840 (Planta Rionegro)</option>
                          <option value="LOT-2026-KOR-3312">LOT-2026-KOR-3312 (Bodega Norte)</option>
                          <option value="LOT-2026-EPX-9011">LOT-2026-EPX-9011 (Línea Especial Químicos)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-amber-900 mb-1">Zona de Despacho / Pasillo:</label>
                        <input
                          type="text"
                          value={warehouseZone}
                          onChange={(e) => setWarehouseZone(e.target.value)}
                          className="w-full p-2 bg-white border border-amber-200 rounded-xl text-xs text-slate-800 font-medium"
                        />
                      </div>
                    </div>

                    <button
                      id="allocate-stock-btn"
                      type="button"
                      onClick={handleAllocateStock}
                      className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                    >
                      <Package className="w-4 h-4" />
                      <span>Confirmar Reserva de Stock & Asignar Lote</span>
                    </button>
                  </div>
                ) : (
                  <div className="bg-white p-3.5 rounded-xl border border-amber-200 text-xs space-y-1.5">
                    <p><strong>Operador de Bodega:</strong> {req.inventoryAllocation.allocatedBy}</p>
                    <p><strong>Ubicación en Centro de Distribución:</strong> {req.inventoryAllocation.warehouseZone}</p>
                    {req.inventoryAllocation.shortageAlert && (
                      <p className="text-red-600 font-bold flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" /> Alerta: Se solicitó reabastecimiento urgente de {req.inventoryAllocation.missingGallons} galones.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 3. QUALITY CONTROL INSPECTION MODULE */}
            {(req.status === 'calidad' || req.qualityChecklist || currentUser.role === 'calidad_servicio') && (
              <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#2FAE6D] text-white flex items-center justify-center font-bold text-sm">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-emerald-950">Módulo de Calidad & Certificación</h4>
                      <p className="text-xs text-emerald-700">Inspección de laboratorio antes de despacho y emisión de certificado ISO 9001.</p>
                    </div>
                  </div>
                  {req.qualityChecklist && (
                    <span className="text-xs bg-emerald-200 text-emerald-900 font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-emerald-700" /> {req.qualityChecklist.certificateNumber}
                    </span>
                  )}
                </div>

                {!req.qualityChecklist ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div className="bg-white p-2.5 rounded-xl border border-emerald-200">
                        <span className="text-[10px] text-slate-500 block">Viscosidad (KU)</span>
                        <input
                          type="number"
                          value={viscosityKU}
                          onChange={(e) => setViscosityKU(Number(e.target.value))}
                          className="w-full font-bold text-slate-800 text-xs mt-0.5 outline-hidden"
                        />
                        <span className="text-[9px] text-emerald-600 font-bold">✓ Norma 95-105 KU</span>
                      </div>

                      <div className="bg-white p-2.5 rounded-xl border border-emerald-200">
                        <span className="text-[10px] text-slate-500 block">Poder Cubriente (%)</span>
                        <input
                          type="number"
                          step="0.1"
                          value={opacityPercent}
                          onChange={(e) => setOpacityPercent(Number(e.target.value))}
                          className="w-full font-bold text-slate-800 text-xs mt-0.5 outline-hidden"
                        />
                        <span className="text-[9px] text-emerald-600 font-bold">✓ &gt;98% Requerido</span>
                      </div>

                      <div className="bg-white p-2.5 rounded-xl border border-emerald-200">
                        <span className="text-[10px] text-slate-500 block">Delta E de Color</span>
                        <p className="font-bold text-slate-800 text-xs mt-0.5">&lt; 0.35 ΔE</p>
                        <span className="text-[9px] text-emerald-600 font-bold">✓ Tono Homogéneo</span>
                      </div>

                      <div className="bg-white p-2.5 rounded-xl border border-emerald-200">
                        <span className="text-[10px] text-slate-500 block">Sellado de Envase</span>
                        <p className="font-bold text-slate-800 text-xs mt-0.5">Conforme</p>
                        <span className="text-[9px] text-emerald-600 font-bold">✓ Sin fugas</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-emerald-900 mb-1">Observaciones de Laboratorio:</label>
                      <input
                        type="text"
                        value={qualityObs}
                        onChange={(e) => setQualityObs(e.target.value)}
                        className="w-full p-2 bg-white border border-emerald-200 rounded-xl text-xs text-slate-800"
                      />
                    </div>

                    <button
                      id="submit-quality-btn"
                      type="button"
                      onClick={handleQualitySubmit}
                      className="w-full sm:w-auto bg-[#2FAE6D] hover:bg-[#258d58] text-white px-6 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                    >
                      <Award className="w-4 h-4" />
                      <span>Emitir Certificado de Calidad & Autorizar Despacho</span>
                    </button>
                  </div>
                ) : (
                  <div className="bg-white p-4 rounded-xl border border-emerald-200 text-xs space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <div>
                        <p className="font-bold text-emerald-900">Certificado Oficial de Calidad Pintuco</p>
                        <p className="text-slate-500">Inspector Responsable: {req.qualityChecklist.inspectorName}</p>
                      </div>
                      <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-bold">
                        Aprobado para Obra
                      </span>
                    </div>
                    <p><strong>Pruebas Físico-Químicas:</strong> Viscosidad {req.qualityChecklist.viscosityValueKU} KU • Cubrimiento {req.qualityChecklist.opacityPercent}% • Delta E Aprobado</p>
                    <p><strong>Dictamen:</strong> {req.qualityChecklist.observations}</p>
                  </div>
                )}
              </div>
            )}

            {/* 4. POST-SALE SERVICE & WARRANTY */}
            {(req.status === 'servicio' || req.status === 'completado' || req.servicePostSale) && (
              <div className="bg-purple-50/70 p-5 rounded-2xl border border-purple-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold text-sm">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-purple-950">Módulo de Servicio & Garantía Postventa</h4>
                      <p className="text-xs text-purple-700">Seguimiento de aplicación en obra y emisión de póliza de garantía Pintuco.</p>
                    </div>
                  </div>
                  {req.status === 'completado' && (
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Obra Finalizada
                    </span>
                  )}
                </div>

                {req.status !== 'completado' ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-purple-900 mb-1">Satisfacción del Cliente (1 a 5 estrellas):</label>
                        <div className="flex items-center gap-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setSatisfactionRating(star)}
                              className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                            >
                              <Star className={`w-5 h-5 ${star <= satisfactionRating ? 'fill-amber-400' : 'text-slate-300'}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-purple-900 mb-1">Comentarios del Cliente / Residente de Obra:</label>
                        <input
                          type="text"
                          value={clientFeedback}
                          onChange={(e) => setClientFeedback(e.target.value)}
                          className="w-full p-2 bg-white border border-purple-200 rounded-xl text-xs text-slate-800"
                        />
                      </div>
                    </div>

                    <button
                      id="finish-service-btn"
                      type="button"
                      onClick={handleFinishService}
                      className="w-full sm:w-auto bg-purple-700 hover:bg-purple-800 text-white px-6 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                    >
                      <Award className="w-4 h-4 text-emerald-300" />
                      <span>Finalizar Servicio y Emitir Póliza de Garantía</span>
                    </button>
                  </div>
                ) : (
                  <div className="bg-white p-3.5 rounded-xl border border-purple-200 text-xs space-y-1.5">
                    <p><strong>Certificado de Garantía Pintuco:</strong> {req.servicePostSale?.warrantyCertificateId || 'GAR-2026-9901'}</p>
                    <p><strong>Vigencia de Cobertura:</strong> {req.servicePostSale?.warrantyYears || 5} Años</p>
                    <p className="flex items-center gap-1">
                      <strong>Calificación del Cliente:</strong>
                      <span className="text-amber-500 font-bold flex items-center">
                        {'★'.repeat(req.servicePostSale?.clientSatisfactionRating || 5)}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            Trazabilidad segura registrada en ColorLink Pintuco.
          </div>
          <button
            onClick={() => setSelectedRequestForDetail(null)}
            className="px-5 py-2 bg-[#142154] hover:bg-slate-800 text-white text-xs font-bold rounded-xl cursor-pointer"
          >
            Cerrar Ficha
          </button>
        </div>
      </div>
    </div>
  );
};
