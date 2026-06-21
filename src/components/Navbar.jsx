import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Run Xray', to: '/run-xray' },
  { label: 'Deals', to: '/deals' },
  { label: 'Submit Report', to: '/submit-report' },
];

const linkClass = ({ isActive }) =>
  `relative px-3 py-2 text-sm font-semibold transition ${
    isActive ? 'text-pinkx' : 'text-ink hover:text-pinkx'
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="container-x flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && <span className="absolute inset-x-3 -bottom-[19px] h-1 rounded-full bg-pink-gradient" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <button
          className="rounded-2xl border border-slate-200 p-2 text-ink md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <div className="container-x flex flex-col gap-2 px-0">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-sm font-bold ${isActive ? 'bg-pinksoft text-pinkx' : 'text-ink'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
