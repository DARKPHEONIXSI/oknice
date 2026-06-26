import React, { useState } from 'react';
import { ChevronRight, Clock, Award } from 'lucide-react';
import { TECHNIQUES } from '../mock';

const Techniques = () => {
  const [active, setActive] = useState(TECHNIQUES[0]);

  return (
    <div className="relative z-10 pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="eyebrow mb-4">Field Manual</div>
          <h1 className="font-serif-display text-5xl md:text-7xl ice-shine">Techniques</h1>
          <p className="mt-5 text-frost-muted max-w-2xl mx-auto">A studied reference of jumps, spins, and the connecting moves that make a program a piece of art.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* List */}
          <div className="lg:col-span-4">
            <div className="glass rounded-2xl p-3">
              {TECHNIQUES.map((t) => (
                <button key={t.id} onClick={() => setActive(t)} className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between ${active.id === t.id ? 'bg-white/10' : 'hover:bg-white/5'}`}>
                  <div>
                    <div className="text-[10px] tracking-[0.25em] uppercase text-frost-soft">{t.difficulty}</div>
                    <div className="font-serif-display text-xl text-frost mt-1">{t.name}</div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${active.id === t.id ? 'text-frost' : 'text-frost-soft'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Detail */}
          <div className="lg:col-span-8">
            <div className="glass rounded-3xl overflow-hidden lift">
              <div className="relative h-72 md:h-96">
                <img src={active.image} alt={active.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07101e]/90 via-[#07101e]/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full text-[10px] tracking-[0.25em] uppercase bg-white/15 border border-white/20">{active.difficulty}</span>
                    <span className="px-3 py-1 rounded-full text-xs text-frost-muted border border-white/15 inline-flex items-center gap-1.5"><Clock className="w-3 h-3" /> {active.duration}</span>
                  </div>
                  <h2 className="font-serif-display text-4xl md:text-5xl text-frost">{active.name}</h2>
                </div>
              </div>
              <div className="p-8 md:p-10">
                <p className="text-frost-muted text-lg leading-relaxed">{active.summary}</p>
                <div className="mt-8">
                  <div className="eyebrow mb-5">Step by step</div>
                  <ol className="space-y-4">
                    {active.steps.map((s, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="shrink-0 w-9 h-9 rounded-full glass-strong inline-flex items-center justify-center text-sm">{i + 1}</span>
                        <span className="text-frost-muted leading-relaxed pt-1.5">{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-2 text-sm text-frost-muted">
                  <Award className="w-4 h-4" /> Practice with a certified coach. Take it slow.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Techniques;
