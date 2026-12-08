import { aboutLines, interests } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';

const About = () => (
  <section id="about" className="section">
    <div className="container-page">
      <SectionHeading eyebrow="about" title="Beyond the code" />

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <Reveal className="card overflow-hidden">
          <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 dark:border-white/10">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-3 font-mono text-xs text-slate-500">~/aadi/philosophy.md</span>
          </div>
          <ol className="space-y-2 p-6 font-mono text-sm leading-relaxed sm:text-base">
            {aboutLines.map((line, i) => (
              <li key={i} className="flex gap-4">
                <span className="w-5 shrink-0 select-none text-right text-slate-400 dark:text-slate-600">{i + 1}</span>
                <span
                  className={
                    i === aboutLines.length - 1
                      ? 'font-semibold text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-700 dark:text-slate-300'
                  }
                >
                  {line}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={100} className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">When I'm not coding</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            You'll probably find me looking up at the night sky, plotting a chess opening, or planning the next trip to the
            mountains.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {interests.map((it) => (
              <li key={it} className="chip">
                {it}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
