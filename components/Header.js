'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import TransitionLink from './TransitionLink';

const LINKS = [
  ['/', 'Home'],
  ['/features', 'Features'],
  ['/buy', 'Buy'],
];

export default function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  // transparent at the top, solid after 60px of scroll
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <header className={`header ${solid ? 'solid' : ''}`}>
        <TransitionLink href="/" className="brand">Aureone</TransitionLink>
        <nav className="nav" aria-label="Main">
          {LINKS.map(([href, label]) => (
            <TransitionLink key={href} href={href} className={`nav-link ${pathname === href ? 'active' : ''}`}>
              {label}
            </TransitionLink>
          ))}
        </nav>
        <button
          className={`burger ${open ? 'open' : ''}`}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span />
        </button>
      </header>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {LINKS.map(([href, label]) => (
          <TransitionLink key={href} href={href} onClick={() => setOpen(false)}>{label}</TransitionLink>
        ))}
      </div>
    </>
  );
}
