import { ExternalLink, Rocket, Construction } from 'lucide-react';
import { projects } from '../data/profile';
import { SectionHeading } from './About';
import { GithubIcon } from './BrandIcons';

const ACCENT_MAP = {
  copper: 'var(--accent)',
  slatery: 'var(--slate)',
};

export default function Projects() {
  return (
    <section id="projects" className="px-6 lg:px-10 py-28 bg-grid relative overflow-hidden">
      <div
        className="absolute top-1/3 left-[-10%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)' }}
      />
      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          eyebrow="Portfolio"
          title="My"
          titleAccent="Projects"
          description="A line-up of things I've actually shipped — plus one I'm building right now."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}

          <ComingSoonCard />
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const accent = ACCENT_MAP[project.accent] || 'var(--accent)';

  return (
    <div
      className="group rounded-2xl p-7 flex flex-col relative overflow-hidden transition-all duration-[400ms] ease-out hover:-translate-y-2 animate-fade-up"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        animationDelay: `${index * 0.08}s`,
        transitionProperty: 'transform, box-shadow, border-color',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `color-mix(in srgb, ${accent} 50%, transparent)`;
        e.currentTarget.style.boxShadow = `0 24px 60px -20px color-mix(in srgb, ${accent} 35%, transparent)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* glow wash on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-[400ms] pointer-events-none"
        style={{ background: `radial-gradient(420px circle at 50% 0%, color-mix(in srgb, ${accent} 12%, transparent), transparent 70%)` }}
      />

      {/* top accent bar — widens on hover */}
      <div
        className="absolute top-0 left-0 h-[3px] transition-all duration-[400ms] ease-out"
        style={{ background: accent, width: '40%' }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-[400ms]"
        style={{ background: accent }}
      />

      <div className="flex items-start justify-between mb-5 relative">
        <span
          className="font-mono text-[11px] uppercase tracking-wide px-2.5 py-1 rounded-md transition-transform duration-300 group-hover:scale-105"
          style={{ background: 'var(--accent-soft)', color: accent }}
        >
          {project.category}
        </span>
        {project.inProgress ? (
          <span className="flex items-center gap-1.5 text-[11px] font-mono" style={{ color: accent }}>
            <Construction size={12} className="animate-pulse" />
            Building
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-[11px] font-mono" style={{ color: 'var(--text-faint)' }}>
            <Rocket size={12} />
            {project.status}
          </span>
        )}
      </div>

      <h3
        className="font-display font-bold text-[20px] mb-3 transition-colors duration-300 relative"
        style={{ color: 'var(--text)' }}
        onMouseEnter={(e) => (e.currentTarget.style.color = accent)}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text)')}
      >
        {project.name}
      </h3>

      <p className="text-[14px] leading-relaxed flex-1 relative" style={{ color: 'var(--text-dim)' }}>
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-6 mb-7 relative">
        {project.stack.map((s) => (
          <span
            key={s}
            className="text-[11.5px] font-mono px-2.5 py-1 rounded-md transition-colors duration-300"
            style={{ background: 'var(--bg-elevated)', color: 'var(--text-dim)', border: '1px solid var(--border)' }}
          >
            {s}
          </span>
        ))}
      </div>

      <div className="flex gap-3 relative">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md text-[13px] font-display font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-ring"
            style={{ border: '1px solid var(--border-strong)', color: 'var(--text)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = accent;
              e.currentTarget.style.color = accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-strong)';
              e.currentTarget.style.color = 'var(--text)';
            }}
          >
            <GithubIcon size={15} className="transition-transform duration-300 group-hover/btn:rotate-[-8deg]" />
            GitHub
          </a>
        ) : (
          <span
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md text-[13px] font-display font-medium"
            style={{ border: '1px solid var(--border)', color: 'var(--text-faint)' }}
          >
            <GithubIcon size={15} />
            Private
          </span>
        )}
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md text-[13px] font-display font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-ring"
            style={{ background: accent, color: '#000051' }}
          >
            <ExternalLink size={15} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            Live Demo
          </a>
        ) : (
          <span
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md text-[13px] font-display font-medium"
            style={{ border: '1px solid var(--border)', color: 'var(--text-faint)' }}
          >
            In Progress
          </span>
        )}
      </div>
    </div>
  );
}

function ComingSoonCard() {
  return (
    <div
      className="rounded-2xl p-7 flex flex-col items-center justify-center text-center gap-3 min-h-[280px] animate-fade-up"
      style={{ border: '1.5px dashed var(--border-strong)', animationDelay: '0.3s' }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center"
        style={{ background: 'var(--accent-soft)' }}
      >
        <Rocket size={20} style={{ color: 'var(--accent)' }} />
      </div>
      <h4 className="font-display font-semibold text-[16px]" style={{ color: 'var(--text)' }}>
        More Coming Soon
      </h4>
      <p className="text-[13.5px] max-w-[220px]" style={{ color: 'var(--text-faint)' }}>
        Currently shipping the CRM build — next project lands after.
      </p>
    </div>
  );
}
