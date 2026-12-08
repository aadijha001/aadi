import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';

const Footer = () => (
  <footer className="border-t border-slate-200 py-10 dark:border-white/10">
    <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
      <div className="flex items-center gap-2">
        <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
          <Github size={18} />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
          <Linkedin size={18} />
        </a>
        <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
          <Mail size={18} />
        </a>
        <a href="#top" className="icon-btn" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
