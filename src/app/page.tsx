"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import BookingModal, {
  type BookingRequest,
} from "@/components/BookingModal";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import {
  HOTEL_DATA,
  type RoomCategory,
} from "@/data/hotelData";

type RoomFilter = "all" | RoomCategory;
type DiningKey = keyof typeof HOTEL_DATA.diningOptions;

const roomFilters: { id: RoomFilter; label: string }[] = [
  { id: "all", label: "All Rooms" },
  { id: "standard", label: "Standard (₦45,000)" },
  { id: "superior", label: "Superior (₦47,000)" },
  { id: "executive", label: "Executive (₦52,000)" },
  { id: "suite", label: "Excel Suite (₦75,000)" },
];

const landmarks = [
  ["~1.0 km", "City Plaza, Garki", "Central Garki landmark"],
  ["~3.0 km", "Abuja Shopping Complex", "Central retail access"],
  ["~5.2 km", "Millennium Park", "Central Abuja landmark"],
  ["~37 min", "Nnamdi Azikiwe Airport", "Depending on traffic"],
] as const;

function KineticHeading({
  text,
  className,
}: {
  text: string;
  className: string;
}) {
  return (
    <span aria-label={text} className={className} role="text">
      {text.split(" ").map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          aria-hidden="true"
          className="mr-[0.28em] inline-block whitespace-nowrap last:mr-0"
        >
          {Array.from(word).map((character, characterIndex) => (
            <span
              key={`${character}-${characterIndex}`}
              className="kinetic-char"
            >
              {character}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

function RevealImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  className: string;
  sizes?: string;
}) {
  return (
    <div className={`reveal-frame relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

function localDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isRoomCategory(value: string): value is RoomCategory {
  return HOTEL_DATA.rooms.some((room) => room.id === value);
}

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingRequest, setBookingRequest] = useState<BookingRequest>({
    topic: "Direct Reservation Inquiry",
  });
  const [roomFilter, setRoomFilter] = useState<RoomFilter>("all");
  const [diningKey, setDiningKey] = useState<DiningKey>("breakfast");
  const [heroSlide, setHeroSlide] = useState(0);
  const [addressStatus, setAddressStatus] = useState("");
  const [barRoom, setBarRoom] = useState<RoomCategory>("standard");
  const [barCheckIn, setBarCheckIn] = useState("");
  const [barCheckOut, setBarCheckOut] = useState("");
  const [barDateError, setBarDateError] = useState("");
  const dining = HOTEL_DATA.diningOptions[diningKey];
  const visibleRooms =
    roomFilter === "all"
      ? HOTEL_DATA.rooms
      : HOTEL_DATA.rooms.filter((room) => room.category === roomFilter);

  const openBooking = (topic: string, request: Partial<BookingRequest> = {}) => {
    const now = new Date();
    const defaultCheckIn = new Date(now);
    defaultCheckIn.setDate(defaultCheckIn.getDate() + 1);
    const defaultCheckOut = new Date(defaultCheckIn);
    defaultCheckOut.setDate(defaultCheckOut.getDate() + 1);
    setBookingRequest({
      topic,
      roomId: request.roomId,
      checkIn: request.checkIn ?? localDateString(defaultCheckIn),
      checkOut: request.checkOut ?? localDateString(defaultCheckOut),
      minimumDate: localDateString(now),
    });
    setBookingOpen(true);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % HOTEL_DATA.heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let ticking = false;
    const updateHeroParallax = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const hero = document.getElementById("top");
        const background = document.getElementById("heroParallaxBg");
        const watermark = document.getElementById("heroParallaxWatermark");
        const foreground = document.getElementById("heroParallaxFg");
        if (hero && background && watermark && foreground) {
          const scrollY = window.scrollY;
          const heroHeight = hero.offsetHeight || 800;
          if (scrollY <= heroHeight * 1.2) {
            const bgY = scrollY * 0.28;
            const bgScale = 1.04 + Math.min(scrollY / heroHeight, 1) * 0.08;
            background.style.transform = `translate3d(0, ${bgY.toFixed(1)}px, 0) scale(${bgScale.toFixed(3)})`;
            watermark.style.transform = `translate3d(0, ${(scrollY * -0.18).toFixed(1)}px, 0)`;
            foreground.style.transform = `translate3d(0, ${(scrollY * -0.22).toFixed(1)}px, 0)`;
          }
        }
        ticking = false;
      });
    };

    updateHeroParallax();
    window.addEventListener("scroll", updateHeroParallax, { passive: true });
    window.addEventListener("resize", updateHeroParallax);
    return () => {
      window.removeEventListener("scroll", updateHeroParallax);
      window.removeEventListener("resize", updateHeroParallax);
    };
  }, []);

  useEffect(() => {
    const frames = document.querySelectorAll(".reveal-frame");
    if (!("IntersectionObserver" in window)) {
      frames.forEach((frame) => frame.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" },
    );
    frames.forEach((frame) => observer.observe(frame));
    return () => observer.disconnect();
  }, [roomFilter, diningKey]);

  const handleQuickInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const currentDate = localDateString(new Date());
    if (barCheckIn < currentDate) {
      setBarDateError("Check-in date cannot be in the past.");
      return;
    }
    if (barCheckOut <= barCheckIn) {
      setBarDateError("Check-out must be after check-in.");
      return;
    }
    setBarDateError("");
    openBooking("Book Direct Availability Inquiry", {
      roomId: barRoom,
      checkIn: barCheckIn,
      checkOut: barCheckOut,
    });
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL_DATA.address);
      setAddressStatus("Address copied.");
    } catch {
      setAddressStatus("Could not copy address. Please copy the address text.");
    }
  };

  return (
    <>
      <Navbar onOpenBooking={(topic) => openBooking(topic)} />
      <main className="overflow-x-clip">
        <header
          id="top"
          className="relative h-[100svh] min-h-[640px] max-h-[1080px] w-full overflow-hidden bg-obsidian text-white"
        >
          <div
            id="heroParallaxBg"
            className="absolute inset-0 z-0 will-change-transform"
            style={{ transform: "translate3d(0, 0, 0) scale(1.04)" }}
          >
            <div className="relative h-full w-full">
              {HOTEL_DATA.heroSlides.map((slide, index) => (
                <div
                  key={slide.image}
                  className={`hero-slide absolute inset-0 ${
                    index === heroSlide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={index === 0}
                    unoptimized
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,13,15,0.58)_0%,rgba(13,13,15,0.22)_45%,rgba(13,13,15,0.84)_100%)]" />
          </div>

          <div
            id="heroParallaxWatermark"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[26%] z-10 flex select-none justify-center overflow-hidden will-change-transform sm:top-[24%]"
          >
            <span className="whitespace-nowrap font-serif text-[52px] font-semibold uppercase tracking-[0.14em] text-pink-accent/[0.08] sm:text-[104px] lg:text-[148px]">
              GARKI · ABUJA
            </span>
          </div>

          <div
            id="heroParallaxFg"
            className="relative z-20 mx-auto flex h-[calc(100%-76px)] max-w-[1440px] flex-col justify-end px-5 pb-10 will-change-transform sm:px-8 sm:pb-12 lg:px-12 lg:pb-14"
          >
            <div className="max-w-2xl">
              <span className="mb-3 inline-block text-[11px] font-bold uppercase tracking-[0.26em] text-pink-accent">
                GARKI · ABUJA
              </span>
              <h1 className="text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-white sm:text-[54px] lg:text-[66px]">
                <span className="hero-underline block">Excel Hotel</span>
                <span className="mt-1 block">Quiet Comfort in Garki.</span>
              </h1>
              <p className="mt-4 max-w-md text-[15px] font-normal leading-relaxed text-white/90 sm:text-[17px]">
                Air-conditioned rooms, on-site dining, and easy central Abuja
                access.
              </p>
            </div>
          </div>
          <div className="absolute bottom-6 right-6 z-20 flex gap-2 sm:bottom-8 sm:right-12">
            {HOTEL_DATA.heroSlides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                aria-label={`Show hero image ${index + 1}`}
                aria-pressed={heroSlide === index}
                onClick={() => setHeroSlide(index)}
                className={`h-1.5 rounded-full transition-all ${
                  heroSlide === index
                    ? "w-8 bg-pink-accent"
                    : "w-4 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </header>

        <section
          id="about-excel"
          className="bg-white px-5 py-20 text-charcoal sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {[
                ["Rooms", "#rooms"],
                ["Eat & Drink", "#eat-drink"],
                ["Meet & Chill", "#meet-chill"],
                ["Garki, Abuja", "#garki-sanctuary"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-full border border-charcoal/20 px-4 py-1.5 font-display text-[11px] font-bold uppercase tracking-wider transition hover:border-pink-accent hover:bg-pink-accent hover:text-obsidian"
                >
                  {label}
                </a>
              ))}
            </div>

            <div className="mx-auto max-w-5xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-pink-deep">
                Welcome to Excel Hotel · Garki
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-charcoal sm:text-6xl lg:text-[72px]">
                <KineticHeading
                  text="FEEL AT HOME IN GARKI, ABUJA"
                  className=""
                />
              </h2>
              <p className="mx-auto mt-6 max-w-3xl font-serif text-2xl leading-snug text-charcoal/85 sm:text-3xl lg:text-[34px]">
                Excel Hotel is your calm city base in the heart of Garki—
                positioned off Mohammed Buhari Way near Old CBN for effortless
                workdays, restful nights, and warm Nigerian hospitality.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 items-start gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">
              <div className="group lg:col-span-6">
                <RevealImage
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
                  alt="Welcoming hotel lobby and lounge"
                  className="h-[420px] bg-blush-soft shadow-xl sm:h-[540px]"
                />
              </div>
              <div className="flex flex-col justify-between space-y-10 lg:col-span-6 lg:pt-8">
                <div className="max-w-lg space-y-5">
                  <p className="text-base leading-relaxed text-charcoal/80 sm:text-lg">
                    We invite you to experience Garki and central Abuja with
                    dependable 24-hour front-desk reception, on-site security,
                    air-conditioned rooms, and in-house dining—without
                    unnecessary noise or detours.
                  </p>
                  <p className="text-sm leading-relaxed text-charcoal/65 sm:text-base">
                    Whether you are visiting ministries and banks along
                    Mohammed Buhari Way or flying in through Nnamdi Azikiwe
                    International Airport, Excel Hotel keeps your stay grounded
                    and straightforward.
                  </p>
                  <a
                    href="#garki-sanctuary"
                    className="inline-flex items-center gap-2.5 rounded-full border-2 border-charcoal px-6 py-3 font-display text-xs font-bold uppercase tracking-wider text-charcoal transition hover:border-pink-accent hover:bg-pink-accent hover:text-obsidian"
                  >
                    About Excel Hotel <span>→</span>
                  </a>
                </div>
                <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-12">
                  <div className="group sm:col-span-5">
                    <RevealImage
                      src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
                      alt="Quiet guest room corner"
                      className="h-48 bg-blush-soft shadow-md sm:h-52"
                    />
                  </div>
                  <div className="group sm:col-span-7">
                    <RevealImage
                      src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80"
                      alt="Modern guest bedroom"
                      className="h-60 bg-blush-soft shadow-lg sm:h-72"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="rooms"
          className="bg-nocturnal px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="max-w-4xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-pink-accent">
                01 · Accommodation
              </span>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-[88px]">
                <KineticHeading text="ROOMS & SUITES" className="" />
              </h2>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Choose from Standard, Superior, Executive, or Excel Suite
                tiers—each designed with air conditioning, cable TV, en-suite
                comfort, and attentive front-desk service in Garki.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {roomFilters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={roomFilter === filter.id}
                  onClick={() => setRoomFilter(filter.id)}
                  className={`rounded-full border px-5 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${
                    roomFilter === filter.id
                      ? "border-pink-accent bg-pink-accent text-obsidian"
                      : "border-white/20 text-white/80 hover:border-pink-accent hover:text-pink-accent"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {visibleRooms.map((room) => (
                <article
                  key={room.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition hover:border-pink-accent/50"
                >
                  <div>
                    <div className="p-3.5 pb-0">
                      <RevealImage
                        src={room.image}
                        alt={room.name}
                        className="h-56 bg-white/5"
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-[11px] font-medium text-pink-accent/85">
                        {room.specs}
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-white">
                        {room.name}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-white/70 sm:text-[13px]">
                        {room.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-white/10 px-6 pb-6 pt-4">
                    <div>
                      <div className="font-display text-xl font-extrabold text-pink-accent">
                        ₦{room.rateNaira.toLocaleString("en-NG")}
                      </div>
                      <div className="text-[11px] text-white/50">/ night</div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBooking(`Room Inquiry — ${room.name}`, {
                          roomId: room.id,
                        })
                      }
                      className="rounded-full bg-white px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-nocturnal transition hover:bg-pink-accent"
                    >
                      Reserve
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => openBooking("View & Reserve Rooms")}
                className="inline-flex items-center gap-2.5 rounded-full bg-pink-accent px-8 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-obsidian shadow-xl transition hover:bg-white"
              >
                View &amp; Reserve Rooms <span>↗</span>
              </button>
            </div>
          </div>
        </section>

        <section
          id="eat-drink"
          className="bg-pink-accent px-5 py-20 text-obsidian sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-obsidian/70">
                  02 · On-Site Dining &amp; Bar
                </span>
                <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-[88px]">
                  <KineticHeading text="EAT & DRINK" className="" />
                </h2>
              </div>
              <div
                className="inline-flex flex-wrap items-center gap-2"
                aria-label="Dining options"
              >
                {(Object.keys(HOTEL_DATA.diningOptions) as DiningKey[]).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={diningKey === key}
                      onClick={() => setDiningKey(key)}
                      className={`rounded-full px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${
                        diningKey === key
                          ? "bg-obsidian text-pink-accent"
                          : "bg-white/75 text-obsidian hover:bg-obsidian hover:text-white"
                      }`}
                    >
                      {HOTEL_DATA.diningOptions[key].label}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 items-center gap-8 sm:mt-16 lg:grid-cols-12 lg:gap-12">
              <div className="group lg:col-span-6">
                <RevealImage
                  src={dining.image}
                  alt={dining.headline}
                  className="h-[360px] bg-white/40 shadow-2xl sm:h-[460px]"
                />
              </div>
              <div className="space-y-8 lg:col-span-6">
                <div className="max-w-lg space-y-4">
                  <h3 className="font-serif text-3xl font-semibold leading-tight text-obsidian sm:text-4xl">
                    {dining.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-obsidian/85 sm:text-base">
                    {dining.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => openBooking(dining.topic)}
                    className="inline-flex items-center gap-2.5 rounded-full bg-obsidian px-7 py-3.5 font-display text-xs font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-white hover:text-obsidian"
                  >
                    {dining.cta} <span>↗</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="group">
                    <RevealImage
                      src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
                      alt="Prepared meal plate"
                      className="h-44 bg-white/40 shadow-lg sm:h-48"
                    />
                  </div>
                  <div className="flex flex-col justify-between rounded-[22px] bg-obsidian p-5 text-white">
                    <span className="text-[10.5px] font-bold uppercase tracking-widest text-pink-accent">
                      Guest Highlight
                    </span>
                    <p className="font-serif text-xl leading-snug sm:text-2xl">
                      “Convenient on-site meals and relaxed evening drinks right
                      inside Garki.”
                    </p>
                    <span className="text-[11px] text-white/60">
                      In-House Restaurant &amp; Bar
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="meet-chill"
          className="bg-white px-5 py-20 text-charcoal sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-8 lg:col-span-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-pink-deep">
                  03 · Work &amp; Gatherings
                </span>
                <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-[84px]">
                  <KineticHeading text="MEET & CHILL" className="" />
                </h2>
              </div>
              <div className="group">
                <RevealImage
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
                  alt="Executive meeting and lounge space"
                  className="h-[360px] bg-blush-soft shadow-xl sm:h-[440px]"
                />
              </div>
            </div>
            <div className="flex flex-col justify-between space-y-10 lg:col-span-6 lg:pt-14">
              <div className="max-w-lg space-y-5">
                <p className="font-serif text-2xl leading-snug text-charcoal sm:text-3xl">
                  Whether you are preparing presentations, hosting a small
                  Garki briefing, or unwinding in the evening lounge, Excel
                  Hotel balances focus and downtime.
                </p>
                <p className="text-sm leading-relaxed text-charcoal/70 sm:text-base">
                  Designed around practical hospitality with 24-hour front desk
                  support, compound parking, air-conditioned rooms, and
                  dedicated spaces for small meetings or quiet catch-ups.
                </p>
                <button
                  type="button"
                  onClick={() => openBooking("Meeting Space / Group Inquiry")}
                  className="inline-flex items-center gap-2.5 rounded-full bg-obsidian px-6 py-3.5 font-display text-xs font-bold uppercase tracking-wider text-white shadow transition hover:bg-pink-accent hover:text-obsidian"
                >
                  Inquire About Meetings <span>↗</span>
                </button>
              </div>
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
                <div className="group sm:col-span-7">
                  <RevealImage
                    src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80"
                    alt="Relaxed coffee and lounge seating"
                    className="h-56 bg-blush-soft shadow-lg sm:h-64"
                  />
                </div>
                <div className="space-y-3 rounded-[22px] border border-pink-accent/50 bg-blush-soft p-6 sm:col-span-5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-pink-deep">
                    On-Site Essentials
                  </div>
                  <ul className="space-y-2 text-xs font-semibold text-charcoal">
                    {HOTEL_DATA.amenities.slice(0, 4).map((amenity) => (
                      <li key={amenity}>· {amenity}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="garki-sanctuary"
          className="johnwood-fixed-stage relative overflow-hidden px-5 py-28 text-white sm:px-8 sm:py-36 lg:px-12"
        >
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <div className="rounded-[32px] border border-pink-accent/25 bg-obsidian/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-12 lg:p-16">
              <div className="mx-auto max-w-3xl text-center">
                <span className="inline-flex items-center rounded-full bg-pink-accent/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-pink-accent">
                  Garki, Abuja · Central Location
                </span>
                <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Experience Central Garki
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                  Positioned along{" "}
                  <strong className="text-white">{HOTEL_DATA.address}</strong>
                  —putting banks, administrative offices, shopping plazas, and
                  main Abuja expressways minutes from your door.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
                {landmarks.map(([distance, name, detail], index) => (
                  <div
                    key={name}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center transition hover:border-pink-accent/60 hover:bg-white/[0.11] sm:p-5"
                  >
                    <div
                      className={`font-display text-xl font-extrabold sm:text-2xl ${
                        index === 0 || index === 3
                          ? "text-pink-accent"
                          : "text-white"
                      }`}
                    >
                      {distance}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-white">
                      {name}
                    </div>
                    <div className="mt-0.5 text-[10.5px] text-white/55">
                      {detail}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
                <div className="text-center md:text-left">
                  <div className="text-[10.5px] font-bold uppercase tracking-widest text-pink-accent/80">
                    Garki Street Address
                  </div>
                  <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                    {HOTEL_DATA.address}
                  </p>
                  <p aria-live="polite" className="mt-1 min-h-4 text-xs text-pink-accent">
                    {addressStatus}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={copyAddress}
                    className="rounded-full bg-white px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-obsidian transition hover:bg-pink-accent"
                  >
                    Copy Address
                  </button>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Okemesi+Crescent+Old+CBN+Mohammed+Buhari+Way+Garki+Abuja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/30 bg-white/5 px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-white transition hover:border-pink-accent hover:text-pink-accent"
                  >
                    Google Maps ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => openBooking("Garki Pin & WhatsApp Directions")}
                    className="rounded-full bg-pink-accent px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-obsidian transition hover:bg-white"
                  >
                    WhatsApp Directions ↗
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="deals-packages"
          className="bg-white px-5 py-20 text-charcoal sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto max-w-[1320px] space-y-20">
            <div>
              <div className="mx-auto max-w-2xl text-center">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-pink-deep">
                  Deals &amp; Packages
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-charcoal sm:text-5xl">
                  Direct Stay Options
                </h2>
                <p className="mt-3 text-xs text-charcoal/65 sm:text-sm">
                  Tailored stay options for business travelers, weekend
                  visitors, and direct reservations in Garki.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {HOTEL_DATA.packages.map((hotelPackage) => (
                  <article
                    key={hotelPackage.topic}
                    className="flex flex-col justify-between rounded-3xl border border-pink-accent/45 bg-blush-light p-7 transition hover:border-obsidian"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-pink-accent px-3 py-1 font-display text-[10.5px] font-bold uppercase tracking-wider text-obsidian">
                        {hotelPackage.tag}
                      </span>
                      <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                        {hotelPackage.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-charcoal/70 sm:text-sm">
                        {hotelPackage.description}
                      </p>
                    </div>
                    <div className="mt-7 border-t border-black/10 pt-4">
                      <button
                        type="button"
                        onClick={() => openBooking(hotelPackage.topic)}
                        className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-charcoal transition hover:text-pink-deep"
                      >
                        {hotelPackage.cta} <span>↗</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div
              id="book-direct"
              className="relative overflow-hidden rounded-[32px] bg-nocturnal p-8 text-white shadow-2xl sm:p-12 lg:p-14"
            >
              <Image
                src="https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1800&q=75"
                alt=""
                aria-hidden="true"
                fill
                unoptimized
                sizes="100vw"
                className="pointer-events-none object-cover opacity-25"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/60" />
              <div className="relative z-10 mx-auto max-w-4xl text-center">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-pink-accent">
                  Direct Front-Desk Inquiry
                </span>
                <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
                  <KineticHeading text="BOOK DIRECT" className="" />
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-xs text-white/75 sm:text-sm">
                  Select your dates and preferred room tier below to prepare a
                  direct reservation summary for Excel Hotel’s front desk or
                  WhatsApp desk.
                </p>
                <form
                  onSubmit={handleQuickInquiry}
                  className="mt-8 grid grid-cols-1 items-center gap-3 rounded-3xl bg-white p-3 text-left text-charcoal shadow-2xl sm:grid-cols-2 sm:p-4 lg:grid-cols-12 lg:rounded-full"
                >
                  <div className="border-b border-black/10 px-4 py-1.5 sm:border-b-0 sm:border-r lg:col-span-3">
                    <label
                      htmlFor="barCheckIn"
                      className="block text-[10px] font-bold uppercase tracking-wider text-charcoal/55"
                    >
                      Check-In
                    </label>
                    <input
                      id="barCheckIn"
                      type="date"
                      required
                      value={barCheckIn}
                      onChange={(event) => {
                        setBarCheckIn(event.target.value);
                        setBarDateError("");
                      }}
                      className="mt-0.5 w-full bg-transparent text-xs font-semibold text-charcoal focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div className="border-b border-black/10 px-4 py-1.5 lg:col-span-3 lg:border-b-0 lg:border-r">
                    <label
                      htmlFor="barCheckOut"
                      className="block text-[10px] font-bold uppercase tracking-wider text-charcoal/55"
                    >
                      Check-Out
                    </label>
                    <input
                      id="barCheckOut"
                      type="date"
                      required
                      min={barCheckIn || undefined}
                      value={barCheckOut}
                      onChange={(event) => {
                        setBarCheckOut(event.target.value);
                        setBarDateError("");
                      }}
                      className="mt-0.5 w-full bg-transparent text-xs font-semibold text-charcoal focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div className="px-4 py-1.5 lg:col-span-3">
                    <label
                      htmlFor="barRoomTier"
                      className="block text-[10px] font-bold uppercase tracking-wider text-charcoal/55"
                    >
                      Room Tier
                    </label>
                    <select
                      id="barRoomTier"
                      value={barRoom}
                      onChange={(event) => {
                        if (isRoomCategory(event.target.value)) {
                          setBarRoom(event.target.value);
                        }
                      }}
                      className="mt-0.5 w-full bg-transparent text-xs font-semibold text-charcoal focus:outline-none sm:text-sm"
                    >
                      {HOTEL_DATA.rooms.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} (₦{room.rateNaira.toLocaleString("en-NG")})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="lg:col-span-3">
                    <button
                      type="submit"
                      className="w-full rounded-full bg-obsidian px-6 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition hover:bg-pink-accent hover:text-obsidian"
                    >
                      Check &amp; Inquire ↗
                    </button>
                  </div>
                </form>
                {barDateError && (
                  <p role="alert" className="mt-3 text-sm text-pink-accent">
                    {barDateError}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        <Footer onOpenBooking={(topic) => openBooking(topic)} />
      </main>
      <BookingModal
        isOpen={bookingOpen}
        request={bookingRequest}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}
