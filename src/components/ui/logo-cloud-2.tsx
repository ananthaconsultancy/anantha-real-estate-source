import type { ComponentProps } from "react";
import { PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Logo = { src: string; alt: string; cropPadding?: boolean };

type LogoCloudProps = ComponentProps<"ul"> & {
  logos: Logo[];
};

export function LogoCloud({ logos, className, ...props }: LogoCloudProps) {
  return (
    <ul
      role="list"
      className={cn(
        "grid grid-cols-2 border-l border-t border-slate-200 md:grid-cols-4",
        className,
      )}
      {...props}
    >
      {logos.map((logo, index) => (
        <li
          key={logo.src}
          className={cn(
            "relative flex min-h-24 min-w-0 items-center justify-center border-b border-r border-slate-200 bg-white px-4 py-6 md:min-h-32 md:px-8",
            index % 2 === Math.floor(index / 2) % 2 && "bg-slate-50",
            index % 2 === Math.floor(index / 4) % 2 ? "md:bg-slate-50" : "md:bg-white",
          )}
        >
          <span className={cn(
            "flex min-w-0 max-w-full items-center justify-center",
            logo.cropPadding && "relative aspect-[6/5] w-20 overflow-hidden md:w-28",
          )}>
            <img
              src={logo.src}
              alt={logo.alt}
              loading="lazy"
              decoding="async"
              className={cn(
                "block select-none object-contain",
                logo.cropPadding
                  ? "absolute left-1/2 top-1/2 h-auto w-[360%] max-w-none -translate-x-1/2 -translate-y-1/2"
                  : "h-12 w-auto max-w-full md:h-16",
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
