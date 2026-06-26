import React, { useState } from 'react';
import { MapPin, Mail, Phone, Send, Check } from 'lucide-react';

const Contact = () => {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 2500); };
  return (
    <div className="relative z-10 pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="eyebrow mb-4">Write to us</div>
          <h1 className="font-serif-display text-5xl md:text-7xl ice-shine">Contact</h1>
          <p className="mt-5 text-frost-muted max-w-2xl mx-auto">Story pitches, gear inquiries, or letters from the rink. We read everything.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {[
              { I: MapPin, t: 'Studio', d: '24 Frost Lane, Reykjavik' },
              { I: Mail, t: 'Email', d: 'editor@onice.journal' },
              { I: Phone, t: 'Phone', d: '+354 555 0142' },
            ].map(({ I, t, d }) => (
              <div key={t} className="glass rounded-2xl p-5 flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-white/10 border border-white/15 inline-flex items-center justify-center"><I className="w-4 h-4" /></span>
                <div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-frost-soft">{t}</div>
                  <div className="text-frost mt-1">{d}</div>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={submit} className="lg:col-span-2 glass-strong rounded-3xl p-8 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required placeholder="Your name" className="glass-input px-4 py-3 rounded-xl text-sm" />
              <input required type="email" placeholder="Email" className="glass-input px-4 py-3 rounded-xl text-sm" />
            </div>
            <input placeholder="Subject" className="glass-input w-full px-4 py-3 rounded-xl text-sm" />
            <textarea required rows={7} placeholder="Your message…" className="glass-input w-full px-4 py-3 rounded-xl text-sm resize-none" />
            <button type="submit" className="w-full md:w-auto px-8 py-3 rounded-full btn-ice inline-flex items-center justify-center gap-2 text-sm">
              {sent ? <><Check className="w-4 h-4" /> Sent</> : <><Send className="w-4 h-4" /> Send message</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
