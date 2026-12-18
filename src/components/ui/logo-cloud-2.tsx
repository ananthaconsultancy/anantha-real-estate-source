import type { ComponentProps } from "react";
import { PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const logoFits = {
  cafe: {
    frame: "aspect-[6/5]",
    image: "left-1/2 w-[360%]",
  },
  wordmark: {
    frame: "aspect-[3/1]",
    image: "left-1/2 w-full",
  },
  oswal: {
    frame: "aspect-[3/2]",
    image: "left-[44%] w-[125%]",
  },
  kothari: {
    frame: "aspect-[3/2]",
    image: "left-1/2 w-full",
  },
  bsh: {
    frame: "aspect-[2/1]",
    image: "left-1/2 w-[120%]",
  },
  prestige: {
    frame: "aspect-[9/5]",
    image: "left-1/2 w-full",
  },
  garden: {
    frame: "aspect-[16/9]",
    image: "left-1/2 w-full",
  },
};

type Logo = { src: string; alt: string; fit: keyof typeof logoFits };

type LogoCloudProps = ComponentProps<"ul"> & {
  logos: Logo[];
};

export function LogoCloud({ logos, className, ...props }: LogoCloudProps) {
  return (
    <ul
      role="list"
      className={cn(
        "grid auto-rows-fr grid-cols-2 border-l border-t border-slate-200 md:grid-cols-4",
        className,
      )}
      {...props}
    >
      {logos.map((logo, index) => (
        <li
          key={logo.src}
          className={cn(
            "relative flex min-h-24 min-w-0 items-center justify-center border-b border-r border-slate-200 bg-white px-3 py-4 md:min-h-32 md:px-6 md:py-6",
            index % 2 === Math.floor(index / 2) % 2 && "bg-slate-50",
            index % 2 === Math.floor(index / 4) % 2 ? "md:bg-slate-50" : "md:bg-white",
          )}
        >
          <span className={cn(
            "relative flex w-full min-w-0 max-w-28 items-center justify-center overflow-hidden md:max-w-36",
            logoFits[logo.fit].frame,
          )}>
            <img
              src={logo.src}
              alt={logo.alt}
              loading="lazy"
              decoding="async"
              className={cn(
                "absolute top-1/2 block h-auto max-w-none -translate-x-1/2 -translate-y-1/2 select-none object-contain",
                logoFits[logo.fit].image,
              )}
            />
          </span>
          {index < logos.length - 2 && index % 2 === 0 && (
            <PlusIcon
              aria-hidden="true"
              strokeWidth={1}
              className="pointer-events-none absolute -bottom-3 -right-3 z-10 size-6 text-slate-400 md:hidden"
            />
          )}
          {index < logos.length - 4 && index % 4 !== 3 && (
            <PlusIcon
              aria-hidden="true"
              strokeWidth={1}
              className="pointer-events-none absolute -bottom-3 -right-3 z-10 hidden size-6 text-slate-400 md:block"
            />
          )}
        </li>
      ))}
    </ul>
  );
}
