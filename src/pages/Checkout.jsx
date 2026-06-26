import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, CreditCard, ArrowLeft } from 'lucide-react';
import { PRODUCTS } from '../mock';

const Checkout = () => {
  const nav = useNavigate();
  const cart = [PRODUCTS[0], PRODUCTS[1]];
  const subtotal = cart.reduce((s, p) => s + p.price, 0);
  const shipping = 0;
  const total = subtotal + shipping;
  const [processing, setProcessing] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => { setProcessing(false); nav('/order-success'); }, 1500);
  };

  return (
    <div className="relative z-10 pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-frost-muted hover:text-frost mb-6"><ArrowLeft className="w-4 h-4" /> Continue shopping</Link>
        <h1 className="font-serif-display text-4xl md:text-5xl ice-shine">Checkout</h1>
        <p className="mt-3 text-frost-muted">Simulated payment. No card is charged.</p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form onSubmit={submit} className="lg:col-span-2 space-y-6">
            <div className="glass rounded-2xl p-6">
              <div className="eyebrow mb-4">Contact</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required placeholder="Full name" className="glass-input px-4 py-3 rounded-xl text-sm" />
                <input required type="email" placeholder="Email" className="glass-input px-4 py-3 rounded-xl text-sm" />
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="eyebrow mb-4">Shipping</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required placeholder="Address line 1" className="glass-input md:col-span-2 px-4 py-3 rounded-xl text-sm" />
                <input placeholder="City" className="glass-input px-4 py-3 rounded-xl text-sm" required />
                <input placeholder="Postal code" className="glass-input px-4 py-3 rounded-xl text-sm" required />
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="eyebrow">Payment</div>
                <div className="text-xs text-frost-soft inline-flex items-center gap-1.5"><Lock className="w-3 h-3" /> Encrypted</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required placeholder="Card number" className="glass-input md:col-span-2 px-4 py-3 rounded-xl text-sm" />
                <input required placeholder="MM / YY" className="glass-input px-4 py-3 rounded-xl text-sm" />
                <input required placeholder="CVC" className="glass-input px-4 py-3 rounded-xl text-sm" />
              </div>
            </div>

            <button type="submit" disabled={processing} className="w-full py-4 rounded-full btn-ice inline-flex items-center justify-center gap-2 text-sm disabled:opacity-60">
              <CreditCard className="w-4 h-4" /> {processing ? 'Processing…' : `Pay $${total}`}
            </button>
          </form>

          <aside className="glass-strong rounded-2xl p-6 h-fit">
            <div className="eyebrow mb-4">Your bag</div>
            <div className="space-y-4">
              {cart.map((p) => (
                <div key={p.id} className="flex gap-4">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="text-sm text-frost">{p.name}</div>
                    <div className="text-xs text-frost-soft">{p.colors[0]} · Size {p.sizes[2]}</div>
                  </div>
                  <div className="text-sm text-frost">${p.price}</div>
                </div>
              ))}
            </div>
            <div className="frost-divider my-5" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-frost-muted"><span>Subtotal</span><span>${subtotal}</span></div>
              <div className="flex justify-between text-frost-muted"><span>Shipping</span><span>Free</span></div>
              <div className="flex justify-between text-frost text-lg pt-2"><span>Total</span><span>${total}</span></div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
