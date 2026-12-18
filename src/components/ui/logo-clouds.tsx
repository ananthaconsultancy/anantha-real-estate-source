import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import "./logo-clouds.css";

type LogoEntry = {
  id: string;
  icon: ReactNode;
};

type LogoCloudProps = {
  logos: LogoEntry[];
  title: string;
  subtitle?: string;
  className?: string;
};

export default function LogoCloudSwap({ logos, title, subtitle, className }: LogoCloudProps) {
  const [paused, setPaused] = useState(false);
  const titleId = useId();
  const listId = useId();

  return (
    <section aria-labelledby={titleId} className={cn("bg-white px-4 py-12 sm:py-16", className)}>
      <div className="mx-auto max-w-3xl text-center">
        <h2 id={titleId} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 text-sm leading-relaxed text-slate-600">{subtitle}</p>}
      </div>
      <ul
        id={listId}
        role="list"
        data-paused={paused}
        className="logo-cloud__list mx-auto mt-8 flex max-w-6xl flex-wrap justify-center gap-3 sm:gap-4"
      >
        {logos.map((logo, index) => (
          <li
            key={logo.id}
            style={{ "--logo-delay": `${index * 110}ms` } as CSSProperties}
            className="grid min-h-20 w-[28%] max-w-36 place-items-center rounded-xl border border-slate-200 px-3 py-4 sm:w-32"
          >
            <span className="logo-cloud__mark flex h-12 w-full min-w-0 items-center justify-center">{logo.icon}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="logo-cloud__toggle mx-auto mt-5 grid h-11 w-11 place-items-center rounded-full border border-slate-300 text-slate-800 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        aria-controls={listId}
        aria-label={paused ? "Resume logo animation" : "Pause logo animation"}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </section>
  );
}
