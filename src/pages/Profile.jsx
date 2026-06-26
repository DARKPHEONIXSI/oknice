import React from 'react';
import { Trophy, Calendar, Image as ImageIcon, BookOpen, Settings, Snowflake } from 'lucide-react';
import { PROFILE, POSTS } from '../mock';

const Profile = () => {
  const recent = POSTS.slice(0, 3);
  return (
    <div className="relative z-10 pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="aurora-ribbon" />
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="flex items-center gap-6 md:col-span-2">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border border-white/20">
                <img src={PROFILE.avatar} alt={PROFILE.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-serif-display text-4xl text-frost">{PROFILE.name}</div>
                <div className="text-frost-soft text-sm mt-1">{PROFILE.handle}</div>
                <div className="mt-3 flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-full border border-white/15 text-frost-muted inline-flex items-center gap-1"><Snowflake className="w-3 h-3" /> {PROFILE.level}</span>
                  <span className="px-2.5 py-1 rounded-full border border-white/15 text-frost-muted">Member since {PROFILE.joined}</span>
                </div>
              </div>
            </div>
            <div className="flex md:justify-end">
              <button className="px-5 py-2.5 rounded-full btn-ghost inline-flex items-center gap-2 text-sm"><Settings className="w-4 h-4" /> Edit profile</button>
            </div>
          </div>
          <p className="relative mt-8 text-frost-muted max-w-2xl">{PROFILE.bio}</p>
          <div className="relative mt-8 grid grid-cols-3 gap-4">
            {[{ I: BookOpen, t: 'Essays', n: PROFILE.stats.posts }, { I: ImageIcon, t: 'Gallery', n: PROFILE.stats.gallery }, { I: Trophy, t: 'Badges', n: PROFILE.stats.badges }].map(({ I, t, n }) => (
              <div key={t} className="glass rounded-2xl p-5 text-center">
                <I className="w-4 h-4 mx-auto text-frost-soft" />
                <div className="mt-2 font-serif-display text-3xl text-frost">{n}</div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-frost-soft">{t}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass rounded-3xl p-8">
            <div className="eyebrow mb-5">Recent journal entries</div>
            <div className="space-y-4">
              {recent.map((p) => (
                <div key={p.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors">
                  <img src={p.cover} alt={p.title} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="font-serif-display text-lg text-frost leading-snug">{p.title}</div>
                    <div className="text-xs text-frost-soft mt-1">{p.date} · {p.readTime}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl p-8">
            <div className="eyebrow mb-5">Achievements</div>
            <div className="space-y-4">
              {PROFILE.achievements.map((a) => (
                <div key={a.id} className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full glass-strong inline-flex items-center justify-center"><Trophy className="w-4 h-4" /></span>
                  <div>
                    <div className="text-sm text-frost">{a.name}</div>
                    <div className="text-xs text-frost-soft inline-flex items-center gap-1"><Calendar className="w-3 h-3" /> {a.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
