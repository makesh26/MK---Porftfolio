import { FileCode, Palette, Braces, Coffee, Database, Box, Code2, Server, GitBranch } from 'lucide-react';
import { skills } from '../data/profile';
import { SectionHeading } from './About';

const ICON_MAP = {
  FileCode,
  Palette,
  Braces,
  Coffee,
  Database,
  Box,
  Code2,
  Server,
  GitBranch,
};

export default function Skills() {
  return (
    <section id="skills" className="px-6 lg:px-10 py-28 relative overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)' }}
      />
      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills &"
          titleAccent="Technologies"
          description="Technologies I've worked with and have developed strong proficiency in."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 mt-16">
          {skills.map((skill, i) => {
            const Icon = ICON_MAP[skill.icon];
            return (
              <div
                key={skill.name}
                className="group rounded-2xl p-6 flex flex-col items-center gap-4 text-center transition-all duration-300 hover:-translate-y-1.5 animate-fade-up"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  animationDelay: `${i * 0.05}s`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'color-mix(in srgb, var(--accent) 45%, transparent)';
                  e.currentTarget.style.boxShadow = '0 16px 40px -16px var(--accent-soft)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <span
                  className="w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: 'var(--accent-soft)' }}
                >
                  {Icon && <Icon size={26} style={{ color: 'var(--accent)' }} strokeWidth={1.8} />}
                </span>
                <span className="font-display font-semibold text-[14.5px]" style={{ color: 'var(--text)' }}>
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
