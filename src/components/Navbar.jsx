import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#about', label: 'about' },
  { href: '#skills', label: 'skills' },
  { href: '#work', label: 'work' },
  { href: '#journey', label: 'journey' },
  { href: '#contact', label: 'contact' },
];

export default function Navbar({ name, role }) {
  const [scrolled, setScrolled] = useState(false);
  const firstName = name.split(' ')[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={scrolled ? 'scrolled' : undefined}>
      <a className="brand" href="#top">
        {firstName} <b>·</b> {role}
      </a>
      <div className="links">
        {NAV_LINKS.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
