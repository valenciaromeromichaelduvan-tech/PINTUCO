import React, { useState } from 'react';
import {
  Sparkles,
  Calculator,
  ShieldCheck,
  Clock,
  Droplets,
  Layers,
  ChevronRight,
  Search,
  Check,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PaintProduct } from '../types';

export const FeaturedProducts: React.FC = () => {
  const { products, searchQuery, setIsRequestModalOpen } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedProductDetails, setSelectedProductDetails] = useState<PaintProduct | null>(null);

  const categories = [
    'Todos',
    'Arquitectónica Interior',
    'Arquitectónica Exterior',
    'Industrial de Alto Rendimiento',
    'Impermeabilización',
    'Esmaltes & Metales',
    'Vial y Demarcación',
  ];

  const filteredProducts = products.filter((prod) => {
    const matchesCategory =
      selectedCategory === 'Todos' || prod.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      !searchQuery ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCalculateWithProduct = (product: PaintProduct) => {
    setIsRequestModalOpen(true);
  };

  return (
    <section id="productos-section" className="py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B2A6B] uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#2FAE6D]" />
              <span>Portafolio Técnico Pintuco</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Los Más Solicitados en Proyectos y Obra
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Fórmulas de alto rendimiento validadas en laboratorio para interiores, fachadas severas, pisos epóxicos y metales.
            </p>
          </div>

          {/* Quick Categories Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 max-w-full">
            {categories.slice(0, 4).map((cat) => (
              <button
                key={cat}
                id={`cat-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1B2A6B] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              id={`product-card-${product.id}`}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group text-left"
            >
              {/* Top Image Container */}
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                {/* Badges */}
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-[#2FAE6D] text-white text-[11px] font-extrabold px-2.5 py-1 rounded-lg shadow-sm">
                    {product.badge}
                  </span>
                )}

                <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-1 rounded-md border border-white/20">
                  {product.code}
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-[11px] font-semibold text-emerald-300 drop-shadow-xs uppercase tracking-wider">
                    {product.category}
                  </p>
                  <h3 className="font-extrabold text-base leading-tight drop-shadow-sm line-clamp-1">
                    {product.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4.5 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                {/* Technical specs pill row */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-[#1B2A6B] shrink-0" />
                    <div>
                      <span className="text-slate-400 block text-[9px] uppercase font-bold">Rendimiento</span>
                      <span className="font-bold text-slate-800">{product.coveragePerGallonSqM} m²/gal</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2FAE6D] shrink-0" />
                    <div>
                      <span className="text-slate-400 block text-[9px] uppercase font-bold">Garantía</span>
                      <span className="font-bold text-slate-800">{product.warrantyYears} Años</span>
                    </div>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Precio Galón Ref.</span>
                    <p className="text-base font-extrabold text-[#1B2A6B]">
                      ${product.pricePerGallonCOP.toLocaleString('es-CO')}
                    </p>
                  </div>
                </div>

                {/* Green Action Button */}
                <button
                  id={`calc-prod-btn-${product.id}`}
                  onClick={() => handleCalculateWithProduct(product)}
                  className="w-full bg-[#2FAE6D] hover:bg-[#26975d] text-white py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Calcular para mi proyecto</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
