import React, { useMemo, useState } from 'react';
import { X, Filter } from 'lucide-react';
import { GALLERY } from '../mock';

const Gallery = () => {
  const tags = useMemo(() => ['All', ...Array.from(new Set(GALLERY.map((g) => g.tag)))], []);
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = active === 'All' ? GALLERY : GALLERY.filter((g) => g.tag === active);

  return (
    <div className="relative z-10 pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="eyebrow mb-4">The Gallery</div>
          <h1 className="font-serif-display text-5xl md:text-7xl ice-shine">Light on ice</h1>
          <p className="mt-5 text-frost-muted max-w-2xl mx-auto">A curated archive of photographs from the season. Filter by mood, click any frame to enlarge.</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap justify-center mb-10">
          <Filter className="w-4 h-4 text-frost-soft mr-2" />
          {tags.map((t) => (
            <button key={t} onClick={() => setActive(t)} className={`px-4 py-2 rounded-full text-xs tracking-wide transition-all ${active === t ? 'bg-white text-[#0a1830]' : 'btn-ghost'}`}>{t}</button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {filtered.map((g) => (
            <button key={g.id} onClick={() => setLightbox(g)} className="mb-5 block w-full break-inside-avoid group">
              <div className="relative overflow-hidden rounded-2xl glass">
                <img src={g.src} alt={g.caption} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-[#07101e]/80 via-transparent to-transparent">
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <div className="text-[10px] tracking-[0.25em] uppercase text-frost-soft">{g.tag}</div>
                    <div className="font-serif-display text-lg text-frost">{g.caption}</div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div onClick={() => setLightbox(null)} className="fixed inset-0 z-[60] bg-[#07101e]/90 backdrop-blur-md flex items-center justify-center p-6 fade-in">
          <button className="absolute top-6 right-6 w-10 h-10 rounded-full btn-ghost inline-flex items-center justify-center"><X className="w-4 h-4" /></button>
          <div className="max-w-5xl max-h-[85vh] w-full" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.caption} className="w-full max-h-[80vh] object-contain rounded-2xl" />
            <div className="mt-4 text-center">
              <div className="text-[10px] tracking-[0.25em] uppercase text-frost-soft">{lightbox.tag}</div>
              <div className="font-serif-display text-xl text-frost mt-1">{lightbox.caption}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
