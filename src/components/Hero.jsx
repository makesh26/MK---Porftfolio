import { useEffect, useState } from 'react';
import { ArrowRight, Download, CircleDot } from 'lucide-react';
import { profile, buildLog } from '../data/profile';
import profilePhoto from '../assets/profile.jpeg';

export default function Hero() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const timeStr = time.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <section
      id="home"
      className="relative pt-[140px] pb-20 px-6 lg:px-10 overflow-hidden"
    >
      {/* ambient glow */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)',
        }}
      />
      <div
        className="absolute top-[20%] left-[-8%] w-[360px] h-[360px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(172,120,235,0.10), transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-14 items-start">
          {/* Left: ledger card */}
          <div className="order-2 lg:order-1 animate-fade-up" style={{ animationDelay: '0.05s' }}>
            <LedgerCard timeStr={timeStr} />
          </div>

          {/* Right: copy */}
          <div className="order-1 lg:order-2">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-mono mb-7 animate-fade-up"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
              }}
            >
              <CircleDot size={12} className="animate-pulse" />
              {profile.status}
            </div>

            <h1
              className="font-display font-bold leading-[1.05] tracking-tight animate-fade-up"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
                color: 'var(--text)',
                animationDelay: '0.1s',
              }}
            >
              I build software
              <br />
              that goes{' '}
              <span style={{ color: 'var(--accent)' }}>live</span>,
              <br />
              not just demos.
            </h1>

            <p
              className="mt-6 max-w-lg text-[16px] leading-relaxed animate-fade-up"
              style={{ color: 'var(--text-dim)', animationDelay: '0.18s' }}
            >
              {profile.summary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '0.26s' }}>
              <a
                href="/Makesh_Kumar_D_Resume.pdf"
                download="Makesh_Kumar_D_Resume.pdf"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-display font-semibold text-[14px] transition-transform hover:-translate-y-0.5 focus-ring"
                style={{ background: 'var(--accent)', color: '#000051' }}
              >
                <Download size={16} />
                Download Resume
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-display font-semibold text-[14px] transition-colors focus-ring"
                style={{ border: '1px solid var(--border-strong)', color: 'var(--text)' }}
              >
                View Projects
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-display font-semibold text-[14px] transition-colors focus-ring"
                style={{ color: 'var(--text-dim)' }}
              >
                Contact Me
                <ArrowRight size={14} />
              </a>
            </div>

            {/* stats */}
            <div className="mt-14 flex gap-10 animate-fade-up" style={{ animationDelay: '0.34s' }}>
              {profile.stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display font-bold text-2xl" style={{ color: 'var(--text)' }}>
                    {s.value}
                  </div>
                  <div className="text-[12px] mt-1 uppercase tracking-wide" style={{ color: 'var(--text-faint)' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* build log strip */}
        <BuildLogStrip />
      </div>
    </section>
  );
}

function LedgerCard({ timeStr }) {
  return (
    <div
      className="rounded-2xl p-6 relative overflow-hidden mx-auto flex flex-col"
      style={{
        background: 'rgba(39, 0, 93, 0.5)',
        border: '1.6px solid var(--border)',
        boxShadow: '0 10px 80px -10px rgba(81, 1, 179, 0.5)',
        width: '350px',
        height: '393.53px',
        maxWidth: '100%',
        marginTop:'80px'
      }}
    >
      <div className="flex justify-center mb-5">
        <div
          className="relative rounded-full p-[3px] flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, var(--grad-1), var(--grad-2), var(--grad-3), var(--grad-4))',
            width: '136px',
            height: '136px',
          }}
        >
          <div
            className="rounded-full overflow-hidden w-full h-full"
            style={{ border: '3px solid var(--bg-card)' }}
          >
            <img 
              src={profilePhoto}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
          <span
            className="absolute bottom-0 right-0 w-5 h-5 rounded-full flex items-center justify-center"
            
            aria-label="Available for work"
          />
        </div>
      </div>

      <div className="flex items-center justify-between mb-4 pb-3" style={{ borderBottom: '1px solid var(--border)' }}>

      </div>

      <div className="font-mono text-[12.5px] leading-6 space-y-0. rounded-2xl p-6 relative overflow-hidden mx-auto flex flex-col "
      style={{
            background: 'rgba(0, 0, 0, 100)',
            width: '300px',
            height: '120px',
          }}>
        <Row k="name" v={`"${profile.name}"`} />
        <Row k="role" v={`"${profile.role}"`} />
        <Row k="qual" v={`"BSc Computer Science"`} />
        
      </div>

      <div className="relative overflow-hidden mx-auto flex flex-col" style={{ borderTop: '0px solid var(--border)', paddingTop:'20px' }}>
        <div className="flex items-center gap-2 text-[12px] font-mono " style={{ color: 'var(--text-dim)' }}>
          <span className="w-2 h-2 rounded-full " style={{ background: '#00fa3a' }} />
          Available for work
        </div>
      </div>
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div>
      <span style={{ color: 'var(--slate)' }}>{k}</span>
      <span style={{ color: 'var(--text-faint)' }}>: </span>
      <span style={{ color: 'var(--accent)' }}>{v}</span>
    </div>
  );
}

function BuildLogStrip() {
  return (
    <div className="mt-20 pt-8 animate-fade-up" style={{ borderTop: '1px solid var(--border)', animationDelay: '0.4s' }}>
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--text-faint)' }}>
          Build Log
        </span>
        <span className="font-mono text-[11px]" style={{ color: 'var(--text-faint)' }}>
          {buildLog.filter((b) => b.status === 'shipped').length} shipped
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {buildLog.map((b, i) => (
          <div
            key={i}
            className="px-4 py-3 rounded-lg flex items-center justify-between"
            style={{
              background: 'var(--bg-card)',
              border: `1px solid ${b.status === 'in-progress' ? 'color-mix(in srgb, var(--accent) 35%, transparent)' : 'var(--border)'}`,
              opacity: b.status === 'queued' ? 0.55 : 1,
            }}
          >
            <div>
              <div className="font-mono text-[10px]" style={{ color: 'var(--text-faint)' }}>
                {b.tag}
              </div>
              <div className="font-display font-semibold text-[13px] mt-0.5" style={{ color: 'var(--text)' }}>
                {b.title}
              </div>
            </div>
            <StatusDot status={b.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusDot({ status }) {
  const color = status === 'shipped' ? '#1efa51' : status === 'in-progress' ? 'var(--accent)' : 'var(--text-faint)';
  return (
    <span
      className="w-2 h-2 rounded-full flex-shrink-0"
      style={{ background: color }}
    />
  );
}
