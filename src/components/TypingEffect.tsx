import { useEffect, useState } from 'react';

const TypingEffect = ({ strings }: { strings: string[] }) => {
  const [text, setText] = useState('');
  const [loop, setLoop] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = strings[loop % strings.length];
    let delay = isDeleting ? 35 : 75;

    if (!isDeleting && text === current) delay = 1600;
    else if (isDeleting && text === '') delay = 300;

    const timer = setTimeout(() => {
      if (!isDeleting && text === current) setIsDeleting(true);
      else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoop((l) => l + 1);
      } else setText(isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loop, strings]);

  return (
    <p className="font-mono text-base text-slate-700 dark:text-slate-300 sm:text-lg" aria-live="off">
      <span className="text-emerald-600 dark:text-emerald-400">$</span> {text}
      <span className="ml-0.5 inline-block h-5 w-2 translate-y-1 animate-blink bg-indigo-500" aria-hidden />
    </p>
  );
};

export default TypingEffect;
