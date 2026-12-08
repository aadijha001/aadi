import { ArrowUpRight, FolderGit2, Github, Globe } from 'lucide-react';
import { profile, projects } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';

const Projects = () => (
  <section id="projects" className="section">
    <div className="container-page">
      <SectionHeading
        eyebrow="projects"
        title="Things I've built"
        subtitle="Side projects spanning full-stack products, real-time web apps, machine learning and developer tooling."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal as="article" key={project.title} delay={i * 60} className="group card card-hover relative flex flex-col p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <FolderGit2 size={20} />
              </span>
              <span className="flex items-center gap-2">
                {project.live && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live
                  </span>
                )}
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">{project.category}</span>
              </span>
            </div>

            <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              <a href={project.live ?? project.github} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
                {project.title}
              </a>
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  #{t.replace(/\s+/g, '')}
                </span>
              ))}
            </div>

            <div className="relative z-10 mt-5 flex items-center gap-5 text-sm font-medium">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                >
                  <Globe size={16} /> Live demo <ArrowUpRight size={16} />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <Github size={16} /> Source
                {!project.live && <ArrowUpRight size={16} />}
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 text-center">
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
          <Github size={16} /> More on GitHub
        </a>
      </Reveal>
    </div>
  </section>
);

export default Projects;
