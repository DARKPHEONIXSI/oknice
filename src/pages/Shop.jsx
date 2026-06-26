import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { PRODUCTS } from '../mock';

const Shop = () => {
  return (
    <div className="relative z-10 pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="eyebrow mb-4">The Shop</div>
          <h1 className="font-serif-display text-5xl md:text-7xl ice-shine">Coach’s skates</h1>
          <p className="mt-5 text-frost-muted max-w-2xl mx-auto">A small, considered selection of boots and blades — hand-chosen by our editorial team and the coaches we trust.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((p) => (
            <Link to={`/shop/${p.id}`} key={p.id} className="glass rounded-3xl overflow-hidden lift group">
              <div className="relative h-80 overflow-hidden bg-white/5">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <span className="absolute top-4 left-4 text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 rounded-full bg-white/95 text-[#0a1830]">{p.badge}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1.5 text-frost-soft mb-2">
                  {Array(5).fill(0).map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
                <div className="font-serif-display text-2xl text-frost">{p.name}</div>
                <p className="mt-2 text-sm text-frost-muted line-clamp-2">{p.short}</p>
                <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between">
                  <div className="text-frost text-lg">${p.price}</div>
                  <span className="text-xs text-frost-soft">View product →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
