"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { isNavigationItemActive, navigationItems } from "@/lib/site-navigation";
import { cn } from "@/lib/utils";

export function Navigation() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <nav aria-label="Main navigation" className="hidden min-w-0 h-full items-center justify-center gap-[clamp(0.7rem,1.1vw,1.25rem)] nav:flex">
      {navigationItems.map((item) => {
        const active = isNavigationItemActive(item, pathname);
        const expanded = openMenu === item.id;

        if (!item.items?.length && item.href) {
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative whitespace-nowrap py-7 text-[9px] font-bold uppercase tracking-[0.08em] transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 sm:text-[10px] xl:text-[11px] xl:tracking-[0.1em]",
                active ? "text-red-600" : "text-zinc-900",
              )}
            >
              {item.label}
              <span className={cn("absolute inset-x-0 bottom-[18px] h-[2px] origin-left bg-red-600 transition-transform duration-200", active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
            </Link>
          );
        }

        return (
          <div
            key={item.id}
            className="relative flex h-full items-center"
            onMouseEnter={() => setOpenMenu(item.id)}
            onMouseLeave={() => setOpenMenu(null)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpenMenu(null);
            }}
          >
            {item.href ? (
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative whitespace-nowrap py-7 text-[9px] font-bold uppercase tracking-[0.08em] transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 sm:text-[10px] xl:text-[11px] xl:tracking-[0.1em]",
                  active || expanded ? "text-red-600" : "text-zinc-900",
                )}
              >
                {item.label}
                <span className={cn("absolute inset-x-0 bottom-[18px] h-[2px] origin-left bg-red-600 transition-transform duration-200", active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
              </Link>
            ) : (
              <span className={cn("group relative whitespace-nowrap py-7 text-[9px] font-bold uppercase tracking-[0.08em] sm:text-[10px] xl:text-[11px]", active || expanded ? "text-red-600" : "text-zinc-900")}>
                {item.label}
                <span className={cn("absolute inset-x-0 bottom-[18px] h-[2px] origin-left bg-red-600 transition-transform duration-200", active || expanded ? "scale-x-100" : "scale-x-0")} />
              </span>
            )}
            <button
              type="button"
              aria-label={`${expanded ? "Close" : "Open"} ${item.label} categories`}
              aria-expanded={expanded}
              aria-controls={`${item.id}-menu`}
              onClick={() => setOpenMenu(expanded ? null : item.id)}
              className={cn("-ml-1 grid size-7 place-items-center rounded-sm text-zinc-900 transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-600", expanded && "text-red-600")}
            >
              <ChevronDown aria-hidden="true" className={cn("size-3 shrink-0 transition-transform duration-200", expanded && "rotate-180")} />
            </button>
            <div
              id={`${item.id}-menu`}
              aria-hidden={!expanded}
              className={cn(
                "absolute left-1/2 top-[calc(100%-8px)] z-50 max-h-[min(72vh,32rem)] w-max min-w-0 max-w-[min(92vw,20rem)] -translate-x-1/2 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-2 shadow-[0_18px_48px_rgba(0,0,0,0.14)] transition duration-150 ease-out",
                expanded ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0",
              )}
            >
              {item.items?.map((link) => (
                <Link
                  key={`${item.id}-${link.label}`}
                  href={link.href}
                  tabIndex={expanded ? 0 : -1}
                  onClick={() => setOpenMenu(null)}
                  className={cn(
                    "block whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-white hover:text-red-700 focus-visible:bg-white focus-visible:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-red-500",
                    pathname === link.href && "font-semibold text-red-700",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
