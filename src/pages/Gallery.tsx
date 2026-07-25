import React, { useState, useMemo } from 'react';
import { Camera, X, ZoomIn, Eye, Heart, Layers } from 'lucide-react';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'gal-001',
      title: 'Store Front View',
      category: 'store',
      imageUrl: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80',
      description: 'The exterior of Rimjhim Medical, located at 440, Hanuman Nagar, Gaya, Bihar. Spacious and easy to locate.'
    },
    {
      id: 'gal-002',
      title: 'Organised Medicine Shelves',
      category: 'medicines',
      imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
      description: 'Categorised medicinal racks ensuring speedy retrieval of both common and rare prescriptions.'
    },
    {
      id: 'gal-003',
      title: 'Premium Baby Care Block',
      category: 'products',
      imageUrl: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=800&q=80',
      description: 'Fully stocked shelves with baby diapers, infant milk formulas, lotions, and sanitised toys.'
    },
    {
      id: 'gal-004',
      title: 'Home Care & Monitors',
      category: 'equipment',
      imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
      description: 'Surgical supplies, digital thermometers, blood pressure gauges, and nebulizers on exhibition.'
    },
    {
      id: 'gal-005',
      title: 'Dermatology & Skin Care',
      category: 'products',
      imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      description: 'Skin health creams, medicated hair products, and everyday personal hygiene accessories.'
    },
    {
      id: 'gal-006',
      title: 'Clean Storage Vault',
      category: 'store',
      imageUrl: 'https://images.unsplash.com/photo-1607619056574-7b8d304f3c6f?auto=format&fit=crop&w=800&q=80',
      description: 'Cool temperature storage area mapping pharmaceutical protocols for biological assets.'
    }
  ];

  const filteredItems = useMemo(() => {
    if (selectedFilter === 'all') return galleryItems;
    return galleryItems.filter(item => item.category === selectedFilter);
  }, [selectedFilter]);

  const filters = [
    { value: 'all', label: 'All Photos' },
    { value: 'store', label: 'Store Front & Interior' },
    { value: 'medicines', label: 'Medicine Shelves' },
    { value: 'products', label: 'Healthcare Products' },
    { value: 'equipment', label: 'Medical Devices' }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 md:py-20 text-slate-800 dark:text-slate-200">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Info */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-medical-green font-bold text-xs tracking-widest uppercase block">
            Inside the Store
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
            Rimjhim Medical Store Gallery
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            Take a virtual tour of our pharmacy storefront and interior in Gaya, Bihar. See how we maintain sterile, highly organised, and fully stocked healthcare counters.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {filters.map((flt) => (
            <button
              key={flt.value}
              onClick={() => setSelectedFilter(flt.value)}
              className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                selectedFilter === flt.value
                  ? 'bg-medical-green text-white shadow-md shadow-medical-green/10'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {flt.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800/80 cursor-pointer hover:shadow-lg hover:scale-[1.01] transition-all duration-300"
            >
              {/* Image Box */}
              <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <span className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/25">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>

              {/* Title & Category info */}
              <div className="p-5">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold text-medical-green uppercase tracking-widest">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-bold text-sm md:text-base text-slate-800 dark:text-slate-100 group-hover:text-medical-green transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Zoom Popup Modal */}
        {lightboxItem && (
          <div 
            className="fixed inset-0 bg-slate-950/90 z-50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300"
            onClick={() => setLightboxItem(null)}
          >
            <div 
              className="relative max-w-4xl w-full bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md cursor-pointer transition-colors z-10"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Main Modal Image */}
              <div className="aspect-16/10 bg-slate-950 overflow-hidden">
                <img 
                  src={lightboxItem.imageUrl} 
                  alt={lightboxItem.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Details Pane */}
              <div className="p-6 md:p-8 space-y-2">
                <span className="text-xs font-bold text-medical-green uppercase tracking-widest block">
                  Category: {lightboxItem.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {lightboxItem.description}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
