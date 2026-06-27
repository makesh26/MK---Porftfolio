import { GraduationCap, MapPin, Briefcase } from 'lucide-react';
import { profile } from '../data/profile';
import profilePhoto from '../assets/profile.jpeg';

const TAG_ICONS = {
  'BSc CS Graduate': GraduationCap,
  'Based in Tamil Nadu': MapPin,
  'Open to Opportunities': Briefcase,
};

export default function About() {
  return (
    <section id="about" className="px-6 lg:px-10 py-28" style={{ background: 'var(--bg-elevated)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Who I Am" title="About" titleAccent="Me" />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-16 items-start mt-16">
          {/* Photo frame */}
          <div className="relative">
            <div
              className="aspect-[4/5] rounded-2xl overflow-hidden relative"
              style={{ border: '1px solid var(--border-strong)' }}
            >
              <img
                src={profilePhoto}
                alt={profile.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-5 font-mono text-[11px]"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,40,0.88), transparent)',
                  color: '#EDEAE3',
                }}
              >
                {profile.name} — {profile.role}
              </div>
            </div>
            {/* corner mark */}
           
          </div>

          {/* Copy */}
          <div>
            <span
              className="font-mono text-[12px] uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              Who I Am
            </span>
            <h3
              className="font-display font-bold mt-3 mb-6"
              style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', color: 'var(--text)' }}
            >
              {profile.role}, building real systems
            </h3>

            <div className="space-y-4">
              {profile.longBio.map((p, i) => (
                <p key={i} className="text-[15.5px] leading-relaxed" style={{ color: 'var(--text-dim)' }}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {profile.tags.map((tag) => {
                const Icon = TAG_ICONS[tag] || Briefcase;
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-display font-medium"
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-dim)',
                    }}
                  >
                    <Icon size={14} style={{ color: 'var(--accent)' }} />
                    {tag}
                  </span>
                );
              })}
            </div>

            <div className="mt-10 pt-8 grid grid-cols-2 gap-6" style={{ borderTop: '1px solid var(--border)' }}>
              <Detail label="Education" value={profile.education} />
              <Detail label="University" value={profile.university} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-widest mb-1" style={{ color: 'var(--text-faint)' }}>
        {label}
      </div>
      <div className="font-display font-semibold text-[15px]" style={{ color: 'var(--text)' }}>
        {value}
      </div>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, titleAccent, description, center = true }) {
  return (
    <div className={center ? 'text-center max-w-2xl mx-auto' : ''}>
      <span
        className="font-mono text-[12px] uppercase tracking-widest"
        style={{ color: 'var(--accent)' }}
      >
        {eyebrow}
      </span>
      <h2
        className="font-display font-bold mt-3"
        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text)' }}
      >
        {title} <span style={{ color: 'var(--accent)' }}>{titleAccent}</span>
      </h2>
      {description && (
        <p className="mt-4 text-[16px]" style={{ color: 'var(--text-dim)' }}>
          {description}
        </p>
      )}
    </div>
  );
}
