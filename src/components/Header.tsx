import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Menu,
  X,
  Layers,
  Sparkles,
  ClipboardList,
  PlusCircle,
  MessageSquare,
  ChevronDown,
  LogIn,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header: React.FC = () => {
  const {
    currentUser,
    switchRole,
    allUsers,
    activeView,
    setActiveView,
    searchQuery,
    setSearchQuery,
    selectedCity,
    setSelectedCity,
    requests,
    setIsRequestModalOpen,
    setIsAuthModalOpen,
    setIsChatOpen,
    products,
  } = useApp();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);

  const cities = ['Bogotá D.C.', 'Medellín', 'Cali', 'Barranquilla', 'Bucaramanga', 'Cartagena'];

  const pendingRequestsCount = requests.filter((r) => r.status !== 'completado').length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveView('products');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top micro banner for role selector & ecosystem awareness */}
      <div className="bg-[#142154] text-white text-xs py-1 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#2FAE6D]/20 text-[#2FAE6D] px-2 py-0.5 rounded-full font-semibold text-[11px] border border-[#2FAE6D]/30">
              <Sparkles className="w-3 h-3" /> Ecosistema ColorLink Activo
            </span>
            <span className="hidden sm:inline text-slate-300">
              Integrando Necesidad ➔ Técnica ➔ Stock ➔ Logística ➔ Calidad
            </span>
          </div>

          {/* Quick role switcher pill */}
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="text-slate-300 hidden md:inline">Vista de Rol:</span>
            <div className="flex items-center bg-white/10 rounded-lg p-0.5">
              {allUsers.map((u) => {
                const isActive = currentUser.role === u.role;
                return (
                  <button
                    key={u.id}
                    id={`role-btn-${u.role}`}
                    onClick={() => switchRole(u.role)}
                    className={`px-2 py-0.5 rounded-md font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#2FAE6D] text-white shadow-xs'
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                    }`}
                    title={`${u.name} (${u.company})`}
                  >
                    {u.role === 'cliente' && 'Cliente'}
                    {u.role === 'asesor_comercial' && 'Asesor'}
                    {u.role === 'bodega_inventario' && 'Bodega'}
                    {u.role === 'calidad_servicio' && 'Calidad'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3 md:gap-6">
          {/* Logo Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              id="brand-logo-btn"
              onClick={() => setActiveView('home')}
              className="flex items-center gap-2.5 text-left group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B2A6B] to-[#0d163a] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <span className="font-extrabold text-xl tracking-tighter text-[#2FAE6D]">P</span>
                <span className="font-bold text-sm tracking-tighter text-white -ml-0.5">C</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-extrabold tracking-tight text-[#1B2A6B]">PINTUCO</span>
                  <span className="text-xs bg-[#2FAE6D] text-white font-bold px-1.5 py-0.2 rounded-sm tracking-wider uppercase">
                    ColorLink
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                  Ecosistema Digital Inteligente
                </span>
              </div>
            </button>

            {/* Menu Hamburger */}
            <div className="relative hidden lg:block ml-2">
              <button
                id="header-solutions-menu-btn"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                <Menu className="w-4 h-4 text-[#1B2A6B]" />
                <span>Soluciones</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isMenuOpen && (
                <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="p-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Módulos del Ecosistema</p>
                  </div>
                  <button
                    onClick={() => { setActiveView('home'); setIsMenuOpen(false); }}
                    className="w-full flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-xl text-left text-sm font-medium text-slate-800"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#1B2A6B] flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Inicio & Flujo 5 Fases</p>
                      <p className="text-xs text-slate-500">Visión global del ciclo de vida</p>
                    </div>
                  </button>
                  <button
                    onClick={() => { setActiveView('products'); setIsMenuOpen(false); }}
                    className="w-full flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-xl text-left text-sm font-medium text-slate-800"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#2FAE6D] flex items-center justify-center">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Catálogo Técnico</p>
                      <p className="text-xs text-slate-500">Viniltex, Koraza, Epóxicos y más</p>
                    </div>
                  </button>
                  <button
                    onClick={() => { setActiveView('dashboard'); setIsMenuOpen(false); }}
                    className="w-full flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-xl text-left text-sm font-medium text-slate-800"
                  >
                    <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                      <ClipboardList className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Panel de Control ({currentUser.role})</p>
                      <p className="text-xs text-slate-500">Gestión según tu rol activo</p>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Central Rounded Search Bar */}
          <div className="flex-1 max-w-lg mx-2">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                id="main-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="¿Qué buscas? (ej. Koraza, Epóxico, Muros, SOL-101)..."
                className="w-full pl-11 pr-10 py-2.5 bg-slate-100 hover:bg-slate-100/80 focus:bg-white text-sm text-slate-800 placeholder-slate-400 rounded-full border border-transparent focus:border-[#1B2A6B] focus:ring-2 focus:ring-[#1B2A6B]/15 outline-hidden transition-all shadow-2xs"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>
          </div>

          {/* Right Action Icons & User Profile */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* City selector dropdown */}
            <div className="relative hidden md:block">
              <button
                id="city-selector-btn"
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#2FAE6D]" />
                <span className="max-w-[90px] truncate">{selectedCity}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isCityDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-50">
                  <div className="px-3 py-1.5 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase">
                    Puntos de Entrega
                  </div>
                  {cities.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setSelectedCity(city);
                        setIsCityDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs transition-colors flex items-center justify-between ${
                        selectedCity === city
                          ? 'bg-emerald-50 text-[#2FAE6D] font-bold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{city}</span>
                      {selectedCity === city && <span className="w-1.5 h-1.5 rounded-full bg-[#2FAE6D]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dashboard / Requests button with badge */}
            <button
              id="nav-dashboard-btn"
              onClick={() => setActiveView('dashboard')}
              className={`relative p-2.5 rounded-xl transition-all cursor-pointer ${
                activeView === 'dashboard'
                  ? 'bg-[#1B2A6B] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title="Panel de Solicitudes y Gestión"
            >
              <ClipboardList className="w-4 h-4" />
              {pendingRequestsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#2FAE6D] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {pendingRequestsCount}
                </span>
              )}
            </button>

            {/* New Paint Request CTA Button (Verde #2FAE6D) */}
            <button
              id="new-request-cta-btn"
              onClick={() => setIsRequestModalOpen(true)}
              className="flex items-center gap-2 bg-[#2FAE6D] hover:bg-[#26975d] text-white px-3.5 sm:px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer transform active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Nueva Solicitud</span>
              <span className="sm:hidden">Cotizar</span>
            </button>

            {/* Iniciar Sesión CTA / Auth Button */}
            <button
              id="header-login-btn"
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#1B2A6B] bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-200/80 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              title="Iniciar Sesión"
            >
              <LogIn className="w-4 h-4 text-[#1B2A6B]" />
              <span>Iniciar Sesión</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Quick Nav Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-100 bg-white py-2 px-3">
        <button
          onClick={() => setActiveView('home')}
          className={`text-xs font-semibold px-3 py-1 rounded-lg ${activeView === 'home' ? 'text-[#1B2A6B] bg-blue-50' : 'text-slate-600'}`}
        >
          Inicio
        </button>
        <button
          onClick={() => setActiveView('products')}
          className={`text-xs font-semibold px-3 py-1 rounded-lg ${activeView === 'products' ? 'text-[#1B2A6B] bg-blue-50' : 'text-slate-600'}`}
        >
          Catálogo
        </button>
        <button
          onClick={() => setActiveView('dashboard')}
          className={`text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-1 ${activeView === 'dashboard' ? 'text-[#1B2A6B] bg-blue-50' : 'text-slate-600'}`}
        >
          <span>Panel</span>
          {pendingRequestsCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#2FAE6D] text-white text-[10px] font-bold flex items-center justify-center">
              {pendingRequestsCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="text-xs font-semibold px-3 py-1 rounded-lg text-[#1B2A6B] bg-blue-50 flex items-center gap-1"
        >
          <LogIn className="w-3.5 h-3.5" />
          <span>Ingresar</span>
        </button>
      </div>
    </header>
  );
};
