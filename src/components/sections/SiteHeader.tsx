"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
// import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/LogoMark";

/**
 * Sits transparent over the hero photo, then turns solid white and compact
 * (88px to 68px) once the page scrolls past 24px. Below 1024px the links move
 * into a full-screen maroon menu.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // CLIENT PREVIEW: only the home page is linked while the client reviews it.
  const previewLinked = (href: string) => href === "/";

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : !href.includes("#") && pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[height,background-color,box-shadow] duration-[240ms] ${
          scrolled
            ? "h-[68px] bg-white shadow-[0_1px_2px_rgba(46,10,18,0.06)]"
            : "h-[68px] bg-transparent lg:h-[88px]"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-[clamp(16px,4vw,48px)]">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-maroon-700 no-underline sm:gap-3"
          >
            <LogoMark />
            <span>
              <span className="block text-[17px] font-extrabold leading-5 sm:text-[21px] sm:font-semibold sm:leading-6">
                Back to Ruhuna
              </span>
              <span className="hidden text-[12px] leading-4 sm:block">
                Faculty of Science · University of Ruhuna
              </span>
            </span>
          </Link>

          <nav
            aria-label="Main"
            className="hidden gap-1 text-[13px] font-bold uppercase leading-5 tracking-[0.12em] lg:flex"
          >
            {nav.map((item) => {
              const active = isActive(item.href);
              // CLIENT PREVIEW: only Home links for now; the other items show as plain text.
              // Remove this block to restore the links.
              if (!previewLinked(item.href)) {
                return (
                  <span
                    key={item.href}
                    className="cursor-default rounded-md px-4 py-2 text-maroon-700"
                  >
                    {item.label}
                  </span>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-4 py-2 no-underline transition-colors ${
                    active
                      ? "bg-gold-500 text-maroon-900"
                      : "text-maroon-700 hover:bg-maroon-700/10 hover:text-maroon-800"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* CLIENT PREVIEW: hidden until the page is approved. Uncomment to restore.
          <Button href="/portal" tone="maroon" className="max-lg:hidden">
            Members Portal
          </Button> */}

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-11 place-items-center rounded-md border-[1.5px] border-maroon-700 bg-white/60 text-maroon-700 lg:hidden"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="on-dark fixed inset-0 z-50 flex flex-col bg-maroon-900 px-5 pb-8 text-white lg:hidden"
        >
          <div className="flex h-[68px] items-center justify-between border-b border-maroon-800">
            <span className="text-[17px] font-extrabold">Back to Ruhuna</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              autoFocus
              className="grid size-11 place-items-center rounded-md border-[1.5px] border-maroon-700 text-white"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Main" className="mt-3 flex flex-col">
            {nav.map((item) =>
              // CLIENT PREVIEW: only Home links for now; the other items show as plain text.
              !previewLinked(item.href) ? (
                <span
                  key={item.href}
                  className="flex items-center justify-between border-b border-maroon-800 py-[18px] text-[26px] font-black uppercase leading-8 tracking-[-0.01em] text-white"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-maroon-800 py-[18px] text-[26px] font-black uppercase leading-8 tracking-[-0.01em] no-underline ${
                    isActive(item.href) ? "text-gold-500" : "text-white"
                  }`}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-lg text-gold-500">
                    →
                  </span>
                </Link>
              ),
            )}
          </nav>
          {/* CLIENT PREVIEW: hidden until the page is approved. Uncomment to restore.
          <Button href="/portal" tone="gold" block className="mt-auto" onClick={() => setOpen(false)}>
            Members Portal
          </Button> */}
        </div>
      )}
    </>
  );
}
