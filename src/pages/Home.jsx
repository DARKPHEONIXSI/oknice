import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Calendar, Clock, Sparkles, Snowflake, ChevronRight } from 'lucide-react';
import { POSTS, TECHNIQUES, PRODUCTS } from '../mock';

const Home = () => {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const s = q.toLowerCase().trim();
    if (!s) return POSTS;
    return POSTS.filter((p) => (p.title + p.excerpt + p.tags.join(' ')).toLowerCase().includes(s));
  }, [q]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="relative z-10">
      {/* HERO */}
      <section className="pt-36 md:pt-44 pb-20 px-4 md:px-8 relative">
        <div className="aurora-ribbon" />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="eyebrow mb-6 flex items-center gap-2"><Sparkles className="w-3 h-3" /> Aurora Frost Edition · Issue 06</div>
              <h1 className="font-serif-display text-5xl md:text-7xl lg:text-8xl leading-[1.02] ice-shine">
                A journal of<br /> ice, light, and<br /> quiet artistry.
              </h1>
              <p className="mt-8 max-w-xl text-frost-muted text-lg leading-relaxed">
                On Ice is a slow magazine for the figure skating community — essays on technique, portraits of the skaters who shape the sport, and the gear that carries them.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link to="/gallery" className="px-6 py-3 rounded-full btn-ice inline-flex items-center gap-2 text-sm">
                  Enter the gallery <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/techniques" className="px-6 py-3 rounded-full btn-ghost inline-flex items-center gap-2 text-sm">
                  Study technique
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden lift glass">
                <img src="https://images.unsplash.com/photo-1509362803586-12d1a67df239" alt="Hero" className="w-full h-[520px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07101e]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="eyebrow mb-2">Cover Story</div>
                  <div className="font-serif-display text-2xl text-frost">The Quiet Power of the Triple Axel</div>
                  <div className="mt-2 text-xs text-frost-muted">Simar Kaur · 6 min read</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats marquee */}
          <div className="mt-20 overflow-hidden border-y border-white/10 py-6">
            <div className="marquee text-frost-muted text-sm tracking-[0.25em] uppercase">
              {Array(2).fill(0).map((_, k) => (
                <div key={k} className="flex items-center gap-12 shrink-0">
                  <span className="flex items-center gap-3"><Snowflake className="w-4 h-4" /> 24 essays this season</span>
                  <span>—</span>
                  <span>89 archival photographs</span>
                  <span>—</span>
                  <span className="flex items-center gap-3"><Snowflake className="w-4 h-4" /> 6 technique guides</span>
                  <span>—</span>
                  <span>Aurora season, ongoing</span>
                  <span>—</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="px-4 md:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <div>
              <div className="eyebrow mb-3">The Journal</div>
              <h2 className="font-serif-display text-4xl md:text-5xl text-frost">Field notes from the ice</h2>
            </div>
            <div className="relative w-full md:w-auto">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-frost-soft" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the journal…" className="glass-input w-full md:w-80 pl-11 pr-4 py-3 rounded-full text-sm" />
            </div>
          </div>

          {featured && (
            <Link to={`/post/${featured.id}`} className="block group">
              <div className="glass rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 lift mb-12">
                <div className="relative overflow-hidden h-[280px] md:h-[440px]">
                  <img src={featured.cover} alt={featured.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-frost-soft text-xs mb-4">
                    {featured.tags.map((t) => <span key={t} className="px-2.5 py-1 rounded-full border border-white/15">{t}</span>)}
                  </div>
                  <h3 className="font-serif-display text-3xl md:text-4xl text-frost leading-tight">{featured.title}</h3>
                  <p className="mt-4 text-frost-muted leading-relaxed">{featured.excerpt}</p>
                  <div className="mt-6 flex items-center gap-6 text-xs text-frost-soft">
                    <span>{featured.author}</span>
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {featured.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {featured.readTime}</span>
                  </div>
                  <div className="mt-8 inline-flex items-center gap-2 text-sm text-frost link-underline w-fit">Read the essay <ArrowRight className="w-4 h-4" /></div>
                </div>
              </div>
            </Link>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((p) => (
              <Link to={`/post/${p.id}`} key={p.id} className="glass rounded-2xl overflow-hidden lift group">
                <div className="relative h-56 overflow-hidden">
                  <img src={p.cover} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6">
                  <div className="flex gap-2 mb-3 text-xs text-frost-soft">{p.tags.map(t => <span key={t} className="px-2 py-0.5 rounded-full border border-white/15">{t}</span>)}</div>
                  <h3 className="font-serif-display text-2xl text-frost leading-snug">{p.title}</h3>
                  <p className="mt-3 text-frost-muted text-sm line-clamp-2">{p.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between text-xs text-frost-soft">
                    <span>{p.author}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {p.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNIQUES TEASER */}
      <section className="px-4 md:px-8 py-20">
        <div className="max-w-7xl mx-auto glass-strong rounded-3xl p-8 md:p-16 relative overflow-hidden">
          <div className="aurora-ribbon" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="eyebrow mb-4">Field Manual</div>
              <h2 className="font-serif-display text-4xl md:text-5xl text-frost">Technique, examined slowly.</h2>
              <p className="mt-6 text-frost-muted max-w-lg">Step-by-step guides for jumps, spins and the in-between moments. Read by skaters, coaches and the curious.</p>
              <Link to="/techniques" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full btn-ice text-sm">Open the manual <ChevronRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {TECHNIQUES.slice(0, 4).map((t) => (
                <div key={t.id} className="glass rounded-2xl p-5 lift">
                  <div className="text-xs text-frost-soft tracking-widest uppercase">{t.difficulty}</div>
                  <div className="mt-2 font-serif-display text-xl text-frost">{t.name}</div>
                  <div className="mt-3 text-xs text-frost-muted">{t.duration}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SHOP TEASER */}
      <section className="px-4 md:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <div>
              <div className="eyebrow mb-3">The Shop</div>
              <h2 className="font-serif-display text-4xl md:text-5xl text-frost">Quiet gear, made for ice.</h2>
            </div>
            <Link to="/shop" className="text-sm text-frost-muted hover:text-frost link-underline inline-flex items-center gap-2">All products <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((p) => (
              <Link to={`/shop/${p.id}`} key={p.id} className="glass rounded-2xl overflow-hidden lift group">
                <div className="relative h-60 overflow-hidden bg-white/5">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-3 left-3 text-[10px] tracking-[0.25em] uppercase px-2.5 py-1 rounded-full bg-white/95 text-[#0a1830]">{p.badge}</span>
                </div>
                <div className="p-5">
                  <div className="font-serif-display text-lg text-frost">{p.name}</div>
                  <div className="mt-1.5 text-xs text-frost-muted line-clamp-2">{p.short}</div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-frost text-sm">${p.price}</div>
                    <div className="text-xs text-frost-soft">View →</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="px-4 md:px-8 py-20">
        <div className="max-w-4xl mx-auto glass-strong rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="aurora-ribbon" />
          <div className="relative">
            <div className="eyebrow mb-4">Subscribe</div>
            <h2 className="font-serif-display text-4xl md:text-5xl text-frost">Letters from the rink.</h2>
            <p className="mt-4 text-frost-muted max-w-xl mx-auto">A monthly letter with one essay, three photographs, and a small note from the editor. No noise.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <input type="email" placeholder="your@email.com" className="glass-input flex-1 px-5 py-3 rounded-full text-sm" />
              <button className="px-6 py-3 rounded-full btn-ice text-sm">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
