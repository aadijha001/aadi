import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Linkedin, Loader2, Mail, MapPin, Phone, Send, XCircle } from 'lucide-react';
import emailjs from 'emailjs-com';
import { profile } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';

type Status = { state: 'idle' | 'sending' | 'success' | 'error'; message: string };

const emptyForm = { from_name: '', email: '', message: '', to_name: '' };

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<Status>({ state: 'idle', message: '' });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const clearStatusLater = () => setTimeout(() => setStatus({ state: 'idle', message: '' }), 8000);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.from_name || !formData.message) {
      setStatus({ state: 'error', message: 'Please fill in every field.' });
      clearStatusLater();
      return;
    }
    setStatus({ state: 'sending', message: '' });
    try {
      await emailjs.send('service_ux90ab1', 'template_vllsx88', formData, 'egxwzgyzYulrFTJ0P');
      setStatus({ state: 'success', message: "Thanks! Your message is on its way — I'll get back to you soon." });
      setFormData(emptyForm);
    } catch {
      setStatus({ state: 'error', message: 'Something went wrong. Please try again, or email me directly.' });
    }
    clearStatusLater();
  };

  const channels = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: 'LinkedIn', value: 'Connect with me', href: profile.linkedin },
    { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: 'Location', value: profile.location },
  ];

  return (
    <section id="contact" className="section bg-white/50 dark:bg-white/[0.015]">
      <div className="container-page">
        <SectionHeading
          eyebrow="contact"
          title="Let's build something together"
          subtitle="Have a role, a project or just want to talk tech? My inbox is always open."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="space-y-3">
            {channels.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-slate-500">{label}</span>
                    <span className="block font-medium text-slate-900 dark:text-white">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="card card-hover flex items-center gap-4 p-4"
                >
                  {content}
                </a>
              ) : (
                <div key={label} className="card flex items-center gap-4 p-4">
                  {content}
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={handleSubmit} className="card space-y-5 p-6 sm:p-8" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="from_name" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Name
                  </label>
                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    required
                    value={formData.from_name}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or role…"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="input-field resize-y"
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className="btn-primary disabled:opacity-60" disabled={status.state === 'sending'}>
                  {status.state === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {status.state === 'sending' ? 'Sending…' : 'Send message'}
                </button>

                <p role="status" aria-live="polite" className="text-sm">
                  {status.state === 'success' && (
                    <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={16} /> {status.message}
                    </span>
                  )}
                  {status.state === 'error' && (
                    <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
                      <XCircle size={16} /> {status.message}
                    </span>
                  )}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
