import { Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="px-6 lg:px-10 py-8" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[12.5px]" style={{ color: 'var(--text-faint)' }}>
          © {new Date().getFullYear()} {profile.name} — portfolio.
        </p>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="focus-ring" style={{ color: 'var(--text-faint)' }}>
            <GithubIcon size={17} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="focus-ring" style={{ color: 'var(--text-faint)' }}>
            <LinkedinIcon size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="focus-ring" style={{ color: 'var(--text-faint)' }}>
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
