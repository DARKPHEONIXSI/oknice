import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Snowflake } from 'lucide-react';

const OrderSuccess = () => {
  return (
    <div className="relative z-10 pt-40 pb-20 px-4 md:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-16 h-16 mx-auto rounded-full glass-strong inline-flex items-center justify-center">
          <Check className="w-7 h-7 text-frost" />
        </div>
        <h1 className="mt-8 font-serif-display text-5xl md:text-6xl ice-shine">Order placed.</h1>
        <p className="mt-5 text-frost-muted max-w-md mx-auto">Thank you for skating with us. A confirmation has been sent to your email. Your order will glide to your door shortly.</p>

        <div className="mt-10 glass rounded-2xl p-8 inline-flex flex-col gap-2 text-left">
          <div className="flex items-center gap-3 text-frost-muted text-sm"><Snowflake className="w-4 h-4" /> Order #AF-{Math.floor(Math.random() * 90000 + 10000)}</div>
          <div className="text-xs text-frost-soft">Estimated delivery 3–5 business days</div>
        </div>

        <div className="mt-10 flex justify-center gap-3">
          <Link to="/shop" className="px-6 py-3 rounded-full btn-ghost text-sm">Back to shop</Link>
          <Link to="/" className="px-6 py-3 rounded-full btn-ice text-sm">Return home</Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
