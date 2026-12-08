import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';

const Education = () => (
  <section id="education" className="section bg-white/50 dark:bg-white/[0.015]">
    <div className="container-page">
      <SectionHeading eyebrow="education" title="Where I studied" />

      <div className="grid gap-5 md:grid-cols-3">
        {education.map((edu, i) => (
          <Reveal key={edu.school} delay={i * 80} className="card card-hover flex flex-col p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <GraduationCap size={20} />
              </span>
              <span className="font-mono text-sm text-slate-500 dark:text-slate-400">{edu.period}</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{edu.school}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{edu.degree}</p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-sm dark:border-white/10">
              <span className="text-slate-500 dark:text-slate-400">{edu.location}</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">{edu.score}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
