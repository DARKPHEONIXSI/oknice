import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ShoppingBag, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../mock';

const Product = () => {
  const { id } = useParams();
  const p = PRODUCTS.find((x) => x.id === Number(id));
  const [size, setSize] = useState(p?.sizes?.[2]);
  const [color, setColor] = useState(p?.colors?.[0]);
  const [img, setImg] = useState(p?.images?.[0]);
  const [added, setAdded] = useState(false);

  if (!p) return <div className="pt-40 text-center text-frost">Product not found.</div>;

  const onAdd = () => { setAdded(true); setTimeout(() => setAdded(false), 1800); };

  return (
    <div className="relative z-10 pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-frost-muted hover:text-frost mb-8"><ArrowLeft className="w-4 h-4" /> Back to shop</Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="glass rounded-3xl overflow-hidden bg-white/5 aspect-[4/5]">
              <img src={img} alt={p.name} className="w-full h-full object-cover" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {p.images.map((src) => (
                <button key={src} onClick={() => setImg(src)} className={`aspect-square rounded-xl overflow-hidden border ${img === src ? 'border-white/60' : 'border-white/10'} `}>
                  <img src={src} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-frost-soft">{p.badge}</div>
            <h1 className="mt-3 font-serif-display text-4xl md:text-5xl text-frost">{p.name}</h1>
            <div className="mt-3 text-2xl text-frost">${p.price}</div>
            <p className="mt-6 text-frost-muted leading-relaxed">{p.description}</p>

            <div className="mt-8">
              <div className="eyebrow mb-3">Color</div>
              <div className="flex gap-2 flex-wrap">
                {p.colors.map((c) => (
                  <button key={c} onClick={() => setColor(c)} className={`px-4 py-2 rounded-full text-xs ${color === c ? 'bg-white text-[#0a1830]' : 'btn-ghost'}`}>{c}</button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="eyebrow mb-3">Size</div>
              <div className="flex gap-2 flex-wrap">
                {p.sizes.map((s) => (
                  <button key={s} onClick={() => setSize(s)} className={`w-12 h-12 rounded-xl text-sm ${size === s ? 'bg-white text-[#0a1830]' : 'btn-ghost'}`}>{s}</button>
                ))}
              </div>
            </div>

            <div className="mt-10 flex gap-3">
              <button onClick={onAdd} className="flex-1 py-4 rounded-full btn-ice inline-flex items-center justify-center gap-2 text-sm">
                {added ? <><Check className="w-4 h-4" /> Added to bag</> : <><ShoppingBag className="w-4 h-4" /> Add to bag</>}
              </button>
              <Link to="/checkout" className="py-4 px-6 rounded-full btn-ghost text-sm inline-flex items-center">Checkout</Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3">
              {[{ I: Truck, t: 'Free shipping' }, { I: ShieldCheck, t: '2-yr warranty' }, { I: RotateCcw, t: '30-day returns' }].map(({ I, t }) => (
                <div key={t} className="glass rounded-xl p-4 text-center">
                  <I className="w-4 h-4 mx-auto text-frost" />
                  <div className="mt-2 text-xs text-frost-muted">{t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
