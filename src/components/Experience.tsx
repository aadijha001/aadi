import { Briefcase, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';

const Experience = () => (
  <section id="experience" className="section">
    <div className="container-page">
      <SectionHeading
        eyebrow="experience"
        title="Where I've worked"
        subtitle="Shipping production features for enterprise customers — from greenfield UI to large-scale migrations."
      />

      <ol className="relative space-y-10 border-l border-slate-200 pl-6 dark:border-white/10 sm:pl-10">
        {experiences.map((exp, i) => (
          <Reveal as="li" key={exp.role} delay={i * 80} className="relative">
            <span className="absolute -left-[37px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-indigo-300 bg-white text-indigo-600 dark:border-indigo-400/40 dark:bg-ink-950 dark:text-indigo-400 sm:-left-[53px]">
              <Briefcase size={12} />
            </span>

            <article className="card card-hover p-6 sm:p-8">
              <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {exp.role} <span className="text-indigo-600 dark:text-indigo-400">· {exp.company}</span>
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {exp.type} · {exp.location}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-sm text-slate-500 dark:text-slate-400">{exp.period}</span>
              </header>

              <p className="mt-4 text-slate-600 dark:text-slate-400">{exp.summary}</p>

              <ul className="mt-5 grid gap-3 md:grid-cols-2">
                {exp.highlights.map((h) => (
                  <li key={h.title} className="flex gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{h.title}. </span>
                      {h.detail}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.stack.map((s) => (
                  <span key={s} className="chip font-mono">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
