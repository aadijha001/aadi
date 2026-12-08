import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import profileImg from '../images/aadi.jpeg';
import TypingEffect from './TypingEffect';
import { experiences, profile, projects } from '../data/portfolio';

const Hero = () => {
  const stats = [
    { value: profile.experienceYears, label: 'Years of professional experience' },
    { value: `${projects.length}`, label: 'Personal projects on GitHub' },
    { value: profile.previousCompany, label: `Previously · ${experiences[0].role}` },
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[32rem] w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/25 via-violet-500/15 to-cyan-400/20 blur-3xl"
        aria-hidden
      />

      <div className="container-page grid items-center gap-14 md:grid-cols-[1.4fr_1fr]">
        <div className="animate-[fadeUp_0.8s_ease-out_both]">
          {profile.openToWork && (
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to new opportunities
            </span>
          )}

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-3 text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
            {profile.role} · JavaScript · Python · C# · Java
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-6">
            <TypingEffect strings={profile.typing} />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View my work <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              Get in touch
            </a>
            <div className="flex items-center gap-2 sm:ml-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <MapPin size={14} /> {profile.location}
          </p>
        </div>

        <div className="relative mx-auto w-64 sm:w-80 md:w-full md:max-w-sm">
          <div
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 opacity-60 blur-2xl"
            aria-hidden
          />
          <div className="relative animate-float overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl">
            <img
              src={profileImg}
              alt={`Portrait of ${profile.name}`}
              className="aspect-square w-full object-cover transition duration-700 md:grayscale-[30%] md:hover:grayscale-0"
            />
          </div>
        </div>
      </div>

      <div className="container-page mt-16">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="card px-6 py-5">
              <dt className="text-sm text-slate-500 dark:text-slate-400">{s.label}</dt>
              <dd className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
