"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isNavigationItemActive, navigationItems } from "@/lib/site-navigation";

export function MobileNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  return (
    <div className="nav:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((value) => !value)}
        className="grid size-10 place-items-center rounded-full text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
      >
        {isOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onKeyDown={(event) => {
              if (event.key === "Escape") setIsOpen(false);
            }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-zinc-100 bg-white px-5 pb-6 pt-3 shadow-xl sm:px-7"
          >
            {navigationItems.map((item) => {
              const active = isNavigationItemActive(item, pathname);

              return item.items ? (
              <section key={item.id} className="border-b border-zinc-100">
                <div className="flex min-h-12 items-center justify-between gap-3">
                  {item.href ? (
                    <Link href={item.href} aria-current={active ? "page" : undefined} onClick={() => setIsOpen(false)} className={`text-xs font-bold uppercase tracking-[0.13em] transition-colors hover:text-red-600 ${active ? "text-red-600" : "text-zinc-900"}`}>
                      {item.label}
                    </Link>
                  ) : <span className={`text-xs font-bold uppercase tracking-[0.13em] ${active ? "text-red-600" : "text-zinc-900"}`}>{item.label}</span>}
                  <button
                    type="button"
                    aria-label={`${expandedMenu === item.id ? "Close" : "Open"} ${item.label} categories`}
                    aria-expanded={expandedMenu === item.id}
                    aria-controls={`mobile-${item.id}-links`}
                    onClick={() => setExpandedMenu(expandedMenu === item.id ? null : item.id)}
                    className="grid size-10 place-items-center rounded-sm text-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-600"
                  >
                    <ChevronDown className={`size-4 transition-transform ${expandedMenu === item.id ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                </div>
                {expandedMenu === item.id && (
                  <div id={`mobile-${item.id}-links`} className="grid gap-1 pb-3 pl-3">
                    {item.items.map((link) => (
                      <Link key={`${item.id}-${link.label}`} href={link.href} onClick={() => setIsOpen(false)} className={`rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-white hover:text-red-700 ${pathname === link.href ? "font-semibold text-red-700" : "text-zinc-600"}`}>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            ) : item.href ? (
              <Link key={item.id} href={item.href} aria-current={active ? "page" : undefined} onClick={() => setIsOpen(false)} className={`flex min-h-12 items-center border-b border-zinc-100 text-xs font-bold uppercase tracking-[0.13em] transition-colors hover:text-red-600 ${active ? "text-red-600" : "text-zinc-900"}`}>
                {item.label}
              </Link>
            ) : null;
            })}
            <div className="mt-5 grid gap-1 rounded-xl bg-zinc-50 px-4 py-4 text-xs text-zinc-500">
              <a className="font-semibold text-zinc-800" href="tel:+923434422398">+92 3434422398</a>
              <a href="mailto:info@salmansports.com">info@salmansports.com</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
