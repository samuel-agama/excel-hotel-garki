"use client";

import { useEffect, useState } from "react";
import { HOTEL_DATA } from "@/data/hotelData";

interface NavbarProps {
  onOpenBooking: (topic: string) => void;
}

const menuLinks = [
  ["01", "Overview", "#about-excel"],
  ["02", "Rooms & Suites", "#rooms"],
  ["03", "Eat & Drink", "#eat-drink"],
  ["04", "Meet & Chill", "#meet-chill"],
  ["05", "Garki Location", "#garki-sanctuary"],
] as const;

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const hero = document.getElementById("top");
        const threshold = hero ? Math.max(120, hero.offsetHeight - 90) : 120;
        setIsScrolled(window.scrollY > threshold);
        ticking = false;
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <div
        id="topAttachedNav"
        className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl ${
          isScrolled ? "scrolled" : ""
        }`}
      >
        <div className="nav-inner mx-auto flex items-center justify-between gap-4">
          <a href="#top" className="group flex flex-col leading-none">
            <span className="nav-brand-title font-display text-base font-extrabold tracking-[0.2em] text-white sm:text-xl">
              EXCEL HOTEL
            </span>
            <span className="nav-brand-sub mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-pink-accent/90 sm:text-[10px]">
              GARKI · ABUJA
            </span>
          </a>
          <button
            id="morphMuffinBtn"
            type="button"
            aria-expanded={isOpen}
            aria-controls="fullScreenIslandMenu"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-3.5 rounded-full border border-pink-accent/45 bg-white/10 py-2 pl-4 pr-3 text-white shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition hover:scale-[1.03] hover:bg-pink-accent hover:text-obsidian active:scale-[0.98] sm:py-2.5 sm:pl-5 sm:pr-3.5"
          >
            <span className="nav-muffin-label font-display text-xs font-extrabold uppercase tracking-[0.16em] sm:text-sm">
              Menu
            </span>
            <span className="nav-muffin-icon flex h-8 w-8 flex-col items-center justify-center gap-1 rounded-full bg-pink-accent text-obsidian shadow-inner sm:h-9 sm:w-9">
              <span className="nav-muffin-bar nav-muffin-bar-top h-0.5 w-3.5 rounded-full bg-obsidian" />
              <span className="nav-muffin-bar nav-muffin-bar-bottom h-0.5 w-2.5 rounded-full bg-obsidian" />
            </span>
          </button>
        </div>
      </div>

      <div
        id="fullScreenIslandMenu"
        role="dialog"
        aria-modal="true"
        aria-label="Full screen navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`menu-overlay fixed inset-0 z-[60] flex h-[100svh] w-screen flex-col justify-between overflow-y-auto bg-obsidian px-6 py-6 text-white sm:px-12 sm:py-8 lg:px-16 ${
          isOpen ? "is-open" : ""
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#top" onClick={closeMenu} className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-[0.2em] sm:text-xl">
              EXCEL HOTEL
            </span>
            <span className="mt-1 text-[9.5px] font-semibold tracking-[0.28em] text-pink-accent">
              GARKI · ABUJA
            </span>
          </a>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close full-screen menu"
            className="inline-flex items-center gap-2.5 rounded-full bg-pink-accent px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-obsidian shadow-xl transition hover:bg-white"
          >
            <span>Close</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="my-auto grid w-full grid-cols-1 items-end gap-10 py-8 lg:mx-auto lg:max-w-[1360px] lg:grid-cols-12">
          <nav className="flex flex-col space-y-2 sm:space-y-3 lg:col-span-8">
            {menuLinks.map(([number, label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="group inline-flex items-baseline gap-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white/90 transition hover:text-pink-accent sm:text-5xl lg:text-6xl"
              >
                <span className="font-sans text-xs font-semibold text-white/40 group-hover:text-pink-accent sm:text-sm">
                  {number}
                </span>
                <span>{label}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenBooking("Full-Screen Menu Reservation");
              }}
              className="group inline-flex items-baseline gap-4 text-left font-display text-3xl font-extrabold uppercase tracking-tight text-pink-accent transition hover:text-white sm:text-5xl lg:text-6xl"
            >
              <span className="font-sans text-xs font-semibold text-pink-accent/70 sm:text-sm">
                06
              </span>
              <span>Reserve Stay ↗</span>
            </button>
          </nav>

          <aside className="space-y-5 rounded-3xl border border-pink-accent/20 bg-white/[0.05] p-6 sm:p-7 lg:col-span-4">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-pink-accent">
                Garki, Abuja
              </span>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                {HOTEL_DATA.address}
              </p>
            </div>
            <div className="space-y-1.5 text-xs text-white/70">
              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-white">
                Listed Front Desk Lines
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {HOTEL_DATA.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="rounded-full bg-white/10 px-3 py-1.5 text-white transition hover:bg-pink-accent hover:text-obsidian"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onOpenBooking("WhatsApp Desk Inquiry");
                }}
                className="rounded-full bg-pink-accent px-5 py-2.5 text-xs font-bold text-obsidian transition hover:bg-white"
              >
                WhatsApp Desk ↗
              </button>
              <a
                href="#book-direct"
                onClick={closeMenu}
                className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-pink-accent hover:text-pink-accent"
              >
                Check Dates
              </a>
            </div>
          </aside>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-white/55 sm:flex-row sm:items-center">
          <span>Excel Hotel · Garki Commercial & Administrative Axis</span>
          <span>
            Stock imagery & indicative directory rates shown pending management
            confirmation
          </span>
        </div>
      </div>
    </>
  );
}
