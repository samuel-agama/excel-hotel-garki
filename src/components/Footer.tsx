"use client";

import { useState } from "react";
import { HOTEL_DATA } from "@/data/hotelData";

interface FooterProps {
  onOpenBooking: (topic: string) => void;
}

const exploreLinks = [
  ["Overview", "#about-excel"],
  ["Rooms & Suites", "#rooms"],
  ["Eat & Drink", "#eat-drink"],
] as const;

const experienceLinks = [
  ["Meet & Chill", "#meet-chill"],
  ["Garki Location", "#garki-sanctuary"],
] as const;

export default function Footer({ onOpenBooking }: FooterProps) {
  const [copyStatus, setCopyStatus] = useState("");

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL_DATA.address);
      setCopyStatus("Address copied.");
    } catch {
      setCopyStatus("Could not copy address. Please copy it from the footer.");
    }
  };

  return (
    <footer
      id="contact"
      className="relative isolate overflow-hidden bg-obsidian px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12"
    >
      <div aria-hidden="true" className="footer-forms pointer-events-none">
        <div className="chrome-orb absolute -left-14 -top-12 h-56 w-56 rotate-12 rounded-[42%] opacity-90 sm:h-72 sm:w-72" />
        <div className="chrome-ribbon absolute -right-12 -top-10 h-44 w-52 rotate-45 rounded-3xl opacity-85 sm:h-56 sm:w-64" />
        <div className="chrome-orb absolute -bottom-16 left-4 h-52 w-52 -rotate-12 rounded-[38%] opacity-85 sm:left-12 sm:h-64 sm:w-64" />
        <div className="chrome-torus absolute -bottom-14 -right-12 flex h-60 w-60 items-center justify-center rounded-full opacity-90 sm:h-80 sm:w-80">
          <div className="h-24 w-24 rounded-full border border-pink-accent/20 bg-obsidian sm:h-32 sm:w-32" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1060px]">
        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-12">
          <section className="flex min-h-[360px] flex-col justify-between rounded-2xl border border-white/[0.08] bg-bento/95 p-7 shadow-2xl backdrop-blur-md sm:min-h-[410px] sm:p-10 lg:col-span-7">
            <div className="relative">
              <h2 className="text-2xl font-semibold leading-[1.18] tracking-tight text-white sm:text-[32px]">
                Planning a stay
                <br />
                in Garki, Abuja?
              </h2>
              <div className="mt-4 inline-block sm:absolute sm:right-4 sm:top-12 sm:mt-0">
                <span className="bubble-tail-pink-top relative inline-flex items-center rounded-xl bg-pink-accent px-4 py-1.5 text-xs font-bold text-obsidian shadow-lg sm:text-[13px]">
                  Welcome to Garki!
                </span>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-2 gap-6 text-[13px] sm:mt-20 sm:grid-cols-3 sm:gap-8">
              <div>
                <h3 className="mb-3 font-semibold text-white">Explore</h3>
                <ul className="space-y-2.5 text-white/60">
                  {exploreLinks.map(([label, href]) => (
                    <li key={href}>
                      <a className="transition hover:text-pink-accent" href={href}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-semibold text-white">Experience</h3>
                <ul className="space-y-2.5 text-white/60">
                  {experienceLinks.map(([label, href]) => (
                    <li key={href}>
                      <a className="transition hover:text-pink-accent" href={href}>
                        {label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenBooking("Direct Room Reservation")}
                      className="text-left transition hover:text-pink-accent"
                    >
                      Reserve Stay
                    </button>
                  </li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h3 className="mb-3 font-semibold text-white">Front Desk Lines</h3>
                <ul className="space-y-2 text-xs text-white/75">
                  {HOTEL_DATA.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="transition hover:text-pink-accent"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-5">
            <section className="flex-1 rounded-2xl border border-white/[0.08] bg-bento/95 p-7 shadow-2xl backdrop-blur-md sm:p-9">
              <h2 className="text-2xl font-semibold leading-[1.18] tracking-tight text-white sm:text-[30px]">
                Front desk &amp;
                <br />
                direct inquiries
              </h2>
              <div className="mt-6 space-y-2.5 text-[13px] text-white/70">
                <p className="text-xs text-white/55">
                  Speak with reception or send a direct inquiry:
                </p>
                <div className="flex flex-wrap gap-2">
                  {HOTEL_DATA.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-pink-accent hover:text-obsidian"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </section>

            <div className="relative grid grid-cols-3 gap-3 sm:gap-4">
              <a
                href={`tel:${HOTEL_DATA.phones[0].replace(/\s/g, "")}`}
                aria-label={`Call ${HOTEL_DATA.phones[0]}`}
                className="group flex aspect-square items-center justify-center rounded-2xl border border-white/[0.08] bg-bento/95 text-white shadow-xl transition hover:bg-white/[0.08] hover:text-pink-accent"
              >
                <svg
                  className="h-6 w-6 transition group-hover:scale-110"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => onOpenBooking("WhatsApp Front Desk Inquiry")}
                aria-label="WhatsApp front desk"
                className="group flex aspect-square items-center justify-center rounded-2xl border border-white/[0.08] bg-bento/95 text-white shadow-xl transition hover:bg-white/[0.08] hover:text-pink-accent"
              >
                <svg
                  className="h-6 w-6 transition group-hover:scale-110"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
                  />
                </svg>
              </button>
              <a
                href="#garki-sanctuary"
                aria-label="Garki location"
                className="group flex aspect-square items-center justify-center rounded-2xl border border-white/[0.08] bg-bento/95 text-white shadow-xl transition hover:bg-white/[0.08] hover:text-pink-accent"
              >
                <svg
                  className="h-6 w-6 transition group-hover:scale-110"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
              </a>
              <div className="pointer-events-none absolute -bottom-3.5 left-1/2 z-20 -translate-x-1/4">
                <span className="bubble-tail-pink relative inline-flex whitespace-nowrap rounded-xl bg-pink-mid px-3.5 py-1.5 text-[11.5px] font-bold text-obsidian shadow-lg sm:text-xs">
                  Reach Front Desk
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-center">
          <p className="text-xs tracking-wide text-white/55">
            Excel Hotel Garki · {HOTEL_DATA.address}
          </p>
          <button
            type="button"
            onClick={copyAddress}
            className="mt-3 text-xs font-semibold text-pink-accent transition hover:text-white"
          >
            Copy Garki address
          </button>
          <p aria-live="polite" className="mt-1 min-h-4 text-xs text-white/60">
            {copyStatus}
          </p>
        </div>
      </div>
    </footer>
  );
}
