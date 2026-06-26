import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Snowflake, Search, ShoppingBag, User } from 'lucide-react';
import { NAV_LINKS, SITE } from '../../mock';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [loc.pathname]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className="px-4 md:px-8">
        <nav className={`mx-auto max-w-7xl flex items-center justify-between gap-6 rounded-2xl px-4 md:px-6 py-3 ${scrolled ? 'glass-strong' : 'glass'}`}>
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/10 border border-white/20">
              <Snowflake className="w-4.5 h-4.5 text-frost" strokeWidth={1.5} />
            </span>
            <div className="leading-tight">
              <div className="font-serif-display text-xl text-frost tracking-wide">{SITE.name}</div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-frost-soft -mt-0.5">{SITE.tagline}</div>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `text-sm tracking-wide link-underline ${isActive ? 'text-frost' : 'text-frost-muted hover:text-frost'}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button className="hidden md:inline-flex w-9 h-9 rounded-full items-center justify-center btn-ghost" aria-label="Search">
              <Search className="w-4 h-4" />
            </button>
            <Link to="/checkout" className="hidden md:inline-flex w-9 h-9 rounded-full items-center justify-center btn-ghost" aria-label="Cart">
              <ShoppingBag className="w-4 h-4" />
            </Link>
            <Link to="/profile" className="hidden md:inline-flex w-9 h-9 rounded-full items-center justify-center btn-ghost" aria-label="Profile">
              <User className="w-4 h-4" />
            </Link>
            <button onClick={() => setOpen(!open)} className="lg:hidden w-9 h-9 rounded-full inline-flex items-center justify-center btn-ghost" aria-label="Menu">
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="lg:hidden mt-3 mx-auto max-w-7xl glass-strong rounded-2xl p-4">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className={({ isActive }) => `block px-3 py-2.5 rounded-lg text-sm ${isActive ? 'bg-white/10 text-frost' : 'text-frost-muted hover:bg-white/5'}`}>{l.label}</NavLink>
                </li>
              ))}
              <li className="pt-2 flex gap-2">
                <Link to="/profile" className="flex-1 text-center text-sm px-3 py-2 rounded-lg btn-ghost">Profile</Link>
                <Link to="/checkout" className="flex-1 text-center text-sm px-3 py-2 rounded-lg btn-ice">Cart</Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
