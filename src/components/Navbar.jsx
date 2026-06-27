import { useEffect, useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.1 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md' : ''
      }`}
      style={{
        backgroundColor: scrolled ? 'color-mix(in srgb, var(--bg) 88%, transparent)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group focus-ring"
          aria-label="Go to home"
        >
          <span
            className="w-9 h-9 rounded-md flex items-center justify-center font-display font-bold text-sm tracking-tight"
            style={{ background: 'var(--accent)', color: '#000051' }}
          >
            {profile.initials}
          </span>
          <span className="font-display font-semibold text-[15px] tracking-tight" style={{ color: 'var(--text)' }}>
            Makesh Kumar D<span style={{ color: 'var(--accent)' }}>.</span>
          </span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1 font-display text-[14px]">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                className="relative px-4 py-2 rounded-md transition-colors focus-ring"
                style={{
                  color: active === item.id ? 'var(--text)' : 'var(--text-dim)',
                }}
              >
                {item.label}
                {active === item.id && (
                  <span
                    className="absolute left-4 right-4 -bottom-[1px] h-[2px] rounded-full"
                    style={{ background: 'var(--accent)' }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Right cluster */}
        <div className="hidden md:flex items-center gap-2">
          <IconLink href={profile.github} label="GitHub profile">
            <GithubIcon size={17} />
          </IconLink>
          <IconLink href={profile.linkedin} label="LinkedIn profile">
            <LinkedinIcon size={17} />
          </IconLink>
          <span className="w-px h-5 mx-1" style={{ background: 'var(--border-strong)' }} />
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-md flex items-center justify-center transition-colors focus-ring"
            style={{ color: 'var(--text-dim)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
          >
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden w-9 h-9 flex items-center justify-center focus-ring"
          style={{ color: 'var(--text)' }}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-1"
          style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-left py-3 font-display text-[15px] border-b focus-ring"
              style={{
                color: active === item.id ? 'var(--accent)' : 'var(--text)',
                borderColor: 'var(--border)',
              }}
            >
              {item.label}
            </button>
          ))}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <IconLink href={profile.github} label="GitHub profile">
                <GithubIcon size={18} />
              </IconLink>
              <IconLink href={profile.linkedin} label="LinkedIn profile">
                <LinkedinIcon size={18} />
              </IconLink>
            </div>
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-md flex items-center justify-center focus-ring"
              style={{ color: 'var(--text-dim)', border: '1px solid var(--border)' }}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-md flex items-center justify-center transition-colors focus-ring"
      style={{ color: 'var(--text-dim)' }}
      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
    >
      {children}
    </a>
  );
}
