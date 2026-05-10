import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { Product, useAppContext } from '../lib/store';

interface ProductPopupProps {
  product: Product;
  onClose: () => void;
}

export default function ProductPopup({ product, onClose }: ProductPopupProps) {
  const { language } = useAppContext();
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const getLocalized = (en: string, es: string, fr: string) => {
    if (language === 'es') return es;
    if (language === 'fr') return fr;
    return en;
  };

  const title = getLocalized(product.titleEn, product.titleEs, product.titleFr);
  const desc = getLocalized(product.descEn, product.descEs, product.descFr);
  const benefits = (getLocalized(product.benefitsEn, product.benefitsEs, product.benefitsFr) || "").split('\n').filter(Boolean);
  const composition = (getLocalized(product.compositionEn, product.compositionEs, product.compositionFr) || "").split('\n').filter(Boolean);
  const directions = (getLocalized(product.directionsEn, product.directionsEs, product.directionsFr) || "").split('\n').filter(Boolean);

  const t = (en: string, es: string, fr: string) => getLocalized(en, es, fr);

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-start sm:pt-8 bg-slate-900/40 font-body selection:bg-secondary-container selection:text-on-secondary-container min-h-screen">
      {/* Pop-up Container */}
      <div className="relative w-full max-w-5xl bg-white shadow-2xl overflow-hidden flex flex-col h-screen sm:h-[90vh] sm:rounded-xl">
        
        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar relative">
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-md hover:bg-slate-100 transition-colors"
          >
            <X size={20} className="text-slate-500" />
          </button>

          {/* 1. Gallery (Top Row of 5 images) */}
          <section className="p-6 pb-2">
            <div className="grid grid-cols-5 gap-2">
              {[0, 1, 2, 3, 4].map((idx) => {
                const imgUrl = product.images?.[idx] || product.imageUrl;
                return (
                  <div 
                    key={idx}
                    className="aspect-square overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setZoomedImage(imgUrl)}
                  >
                    <img alt={`Product View ${idx + 1}`} className="w-full h-full object-cover" src={imgUrl} />
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. Main Content (Two Columns) */}
          <section className="px-8 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              
              {/* Left Column */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                  {t("Clinical Formulation", "Formulación Clínica", "Formulation Clinique")}
                </h4>
                <h1 className="text-4xl font-bold text-slate-800 mb-4">{title}</h1>
                <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                  {desc}
                </p>

                <h3 className="text-lg font-bold text-[#006A5A] mb-2">
                  {t("Core Formulation", "Formulación Principal", "Formulation de Base")}
                </h3>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                  {t("Directions for Use", "Instrucciones de Uso", "Mode d'Emploi")}
                </h4>
                
                <div className="space-y-3">
                  {composition.map((item, idx) => (
                    <p key={idx} className="text-sm text-slate-600 leading-relaxed">
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              {/* Right Column */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-6">
                  {t("Clinical Benefits", "Beneficios Clínicos", "Avantages Cliniques")}
                </h3>
                <div className="space-y-6">
                  {benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded bg-[#E6F4F1] flex items-center justify-center flex-shrink-0 mt-1">
                        <Check size={16} className="text-[#006A5A]" />
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed pt-1">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </section>

          {/* 3. Bottom Grid Section */}
          <section className="px-8 py-10 bg-slate-50/50 border-t border-slate-100">
            <h3 className="text-center text-sm font-bold text-[#006A5A] uppercase tracking-widest mb-10">
              {t("Directions for Use", "Instrucciones de Uso", "Mode d'Emploi")}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10">
              {directions.map((direction, idx) => {
                // Split title and description if there is a colon or just use the text
                const parts = direction.split(':');
                const hasTitle = parts.length > 1;
                const itemTitle = hasTitle ? parts[0].trim() : '';
                const itemDesc = hasTitle ? parts.slice(1).join(':').trim() : direction;

                return (
                  <div key={idx} className="relative">
                    <div className="text-5xl font-bold text-slate-100 absolute -top-6 -left-2 z-0 select-none">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="relative z-10">
                      {hasTitle && (
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          {itemTitle}
                        </h4>
                      )}
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {itemDesc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

        </main>

        {/* 4. Footer: Fixed Buy Button */}
        <footer className="flex-shrink-0 bg-white">
          <a 
            className="w-full h-16 flex items-center justify-center gap-2 text-white font-bold uppercase tracking-widest text-sm transition-all hover:brightness-110" 
            style={{ background: '#006A5A' }}
            href={product.amazonLink || "#"}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("Buy on Amazon", "Comprar en Amazon", "Acheter sur Amazon")} &rarr;
          </a>
        </footer>
      </div>

      {/* Zoomed Image Modal */}
      {zoomedImage && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 sm:p-8 cursor-zoom-out"
          onClick={() => setZoomedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 sm:top-8 sm:right-8 text-white/70 hover:text-white transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setZoomedImage(null);
            }}
          >
            <X size={32} />
          </button>
          <img 
            src={zoomedImage} 
            alt="Zoomed Product" 
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
