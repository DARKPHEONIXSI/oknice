import React, { useState } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { ISU_RULES } from '../mock';

const ISURules = () => {
  const [open, setOpen] = useState(ISU_RULES[0].id);
  return (
    <div className="relative z-10 pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <div className="eyebrow mb-4 inline-flex items-center gap-2 justify-center"><BookOpen className="w-3 h-3" /> Reference</div>
          <h1 className="font-serif-display text-5xl md:text-7xl ice-shine">ISU Rules &amp; Testing</h1>
          <p className="mt-5 text-frost-muted max-w-2xl mx-auto">A plain-language guide to the International Skating Union’s framework for singles, pairs, and ice dance — plus the testing path that gets skaters there.</p>
        </div>

        <div className="glass rounded-3xl p-3 md:p-4">
          {ISU_RULES.map((r) => (
            <button key={r.id} onClick={() => setOpen(open === r.id ? null : r.id)} className="w-full text-left">
              <div className={`p-6 rounded-2xl ${open === r.id ? 'bg-white/10' : 'hover:bg-white/5'} transition-colors`}>
                <div className="flex items-center justify-between">
                  <div className="font-serif-display text-2xl text-frost">{r.title}</div>
                  <ChevronDown className={`w-5 h-5 text-frost-muted transition-transform ${open === r.id ? 'rotate-180' : ''}`} />
                </div>
                {open === r.id && (
                  <p className="mt-5 text-frost-muted leading-relaxed fade-in">{r.body}</p>
                )}
              </div>
              {r.id !== ISU_RULES[ISU_RULES.length - 1].id && <div className="frost-divider my-1" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ISURules;
