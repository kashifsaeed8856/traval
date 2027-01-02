"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HeaderActions } from "@/components/layout/HeaderActions";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Navigation } from "@/components/layout/Navigation";
import { TopInformationBar } from "@/components/layout/TopInformationBar";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isCustomKitsPage = pathname === "/custom-kits" || pathname === "/custom-kits/";

  useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setIsScrolled((currentlyScrolled) => currentlyScrolled ? scrollY > 12 : scrollY > 48);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <>
      <div className="relative z-[60]">
        <TopInformationBar />
      </div>
      <header className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${isScrolled ? "bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]" : "bg-transparent shadow-none"}`}>
        <div className={`mx-auto flex min-h-16 w-full items-center justify-between gap-1 px-3 sm:min-h-[74px] sm:gap-3 sm:px-6 nav:w-[94vw] nav:grid nav:grid-cols-[auto_minmax(0,1fr)_auto] nav:gap-4 nav:px-4 xl:w-[80vw] xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-6 xl:px-4 ${isCustomKitsPage ? "border-b border-zinc-200" : ""}`}>
          <div className="flex min-w-0 items-center gap-2 nav:justify-self-start">
            <Suspense fallback={null}><MobileNavigation /></Suspense>
            <Link href="/" aria-label="Salman Sports home" className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600">
              <Image
                src="/images/logo.png"
                alt="Salman Sports"
                width={458}
                height={117}
                priority
                className="h-auto w-[clamp(104px,34vw,154px)] sm:w-[184px] nav:w-[180px] xl:w-[210px] 2xl:w-[230px]"
              />
            </Link>
          </div>

          <Suspense fallback={null}><Navigation /></Suspense>
          <HeaderActions />
        </div>
      </header>
    </>
  );
}
