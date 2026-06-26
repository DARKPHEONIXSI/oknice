import React from 'react';
import { Link } from 'react-router-dom';
import { Snowflake, Instagram, Twitter, Youtube, Mail } from 'lucide-react';
import { SITE } from '../../mock';

const Footer = () => {
  return (
    <footer className="relative z-10 mt-32">
      <div className="frost-divider mb-16" />
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/10 border border-white/20">
                <Snowflake className="w-5 h-5" strokeWidth={1.5} />
              </span>
              <div>
                <div className="font-serif-display text-2xl text-frost">{SITE.name}</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-frost-soft -mt-0.5">{SITE.tagline}</div>
              </div>
            </div>
            <p className="text-frost-muted max-w-md text-sm leading-relaxed">
              A journal of figure skating — stories, technique, and the artistry of the ice. Built with care for the skating community.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Instagram, Twitter, Youtube, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full btn-ghost inline-flex items-center justify-center" aria-label="social">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="eyebrow mb-4">Explore</div>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="text-frost-muted hover:text-frost">Journal</Link></li>
              <li><Link to="/gallery" className="text-frost-muted hover:text-frost">Gallery</Link></li>
              <li><Link to="/techniques" className="text-frost-muted hover:text-frost">Techniques</Link></li>
              <li><Link to="/shop" className="text-frost-muted hover:text-frost">Shop</Link></li>
            </ul>
          </div>

          <div>
            <div className="eyebrow mb-4">Other</div>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/rules" className="text-frost-muted hover:text-frost">ISU Rules</Link></li>
              <li><Link to="/contact" className="text-frost-muted hover:text-frost">Contact</Link></li>
              <li><Link to="/profile" className="text-frost-muted hover:text-frost">Profile</Link></li>
            </ul>
          </div>
        </div>

        <div className="frost-divider my-10" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-frost-soft">
          <div>© {new Date().getFullYear()} {SITE.name} — Aurora Frost Edition. All rights reserved.</div>
          <div className="flex gap-6"><a href="#" className="hover:text-frost">Privacy</a><a href="#" className="hover:text-frost">Terms</a><a href="#" className="hover:text-frost">Cookies</a></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
