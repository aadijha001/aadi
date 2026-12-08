import { Brain, Code2, Database, LayoutTemplate, Server, Wrench, type LucideIcon } from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  wrench: Wrench,
  brain: Brain,
};

const Skills = () => (
  <section id="skills" className="section bg-white/50 dark:bg-white/[0.015]">
    <div className="container-page">
      <SectionHeading
        eyebrow="skills"
        title="Tech I work with"
        subtitle="Strongest in the TypeScript + Angular ecosystem, comfortable across the stack, and always learning."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = iconMap[group.icon] ?? Code2;
          return (
            <Reveal key={group.title} delay={i * 60} className="card card-hover p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <Icon size={20} />
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
