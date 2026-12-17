"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { HOTEL_DATA, type RoomCategory } from "@/data/hotelData";

export interface BookingRequest {
  topic: string;
  roomId?: RoomCategory;
  checkIn?: string;
  checkOut?: string;
  minimumDate?: string;
}

interface BookingModalProps {
  isOpen: boolean;
  request: BookingRequest;
  onClose: () => void;
}

function toLocalDateInput(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function followingDate(dateInput: string) {
  const date = new Date(`${dateInput}T00:00:00`);
  date.setDate(date.getDate() + 1);
  return toLocalDateInput(date);
}

function isRoomCategory(value: string): value is RoomCategory {
  return HOTEL_DATA.rooms.some((hotelRoom) => hotelRoom.id === value);
}

function countNights(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut || checkOut <= checkIn) return 0;
  const [inYear, inMonth, inDay] = checkIn.split("-").map(Number);
  const [outYear, outMonth, outDay] = checkOut.split("-").map(Number);
  const start = Date.UTC(inYear, inMonth - 1, inDay);
  const end = Date.UTC(outYear, outMonth - 1, outDay);
  return Math.round((end - start) / 86_400_000);
}

function BookingForm({
  request,
  onClose,
}: Omit<BookingModalProps, "isOpen">) {
  const [roomId, setRoomId] = useState<RoomCategory>(
    request.roomId ?? "standard",
  );
  const [checkIn, setCheckIn] = useState(request.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(request.checkOut ?? "");
  const [guests, setGuests] = useState("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const firstInputRef = useRef<HTMLSelectElement>(null);

  const room =
    HOTEL_DATA.rooms.find((hotelRoom) => hotelRoom.id === roomId) ??
    HOTEL_DATA.rooms[0];
  const nights = useMemo(
    () => countNights(checkIn, checkOut),
    [checkIn, checkOut],
  );
  const estimate = room.rateNaira * nights;
  const today = request.minimumDate ?? request.checkIn ?? "";
  const minimumCheckOut = checkIn
    ? followingDate(checkIn)
    : today
      ? followingDate(today)
      : undefined;

  useEffect(() => {
    window.requestAnimationFrame(() => firstInputRef.current?.focus());
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const whatsappUrl = summary
    ? `https://wa.me/${HOTEL_DATA.whatsappNumber}?text=${encodeURIComponent(summary)}`
    : "";

  const buildSummary = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (nights < 1) {
      setError("Choose a check-out date after your check-in date.");
      return;
    }

    const staySummary = [
      `Hello ${HOTEL_DATA.brand} (${HOTEL_DATA.district}),`,
      `Topic: ${request.topic}`,
      `Guest: ${name.trim()} (${phone.trim()})`,
      `Room: ${room.name}`,
      `Dates: ${checkIn} to ${checkOut} (${guests} guest${guests === "1" ? "" : "s"})`,
      `Estimated Total: ₦${estimate.toLocaleString("en-NG")}`,
      `Location: ${HOTEL_DATA.address}`,
      "Please confirm availability.",
    ].join("\n");

    setSummary(staySummary);
    setCopyStatus("");
    setError("");
  };

  const copySummary = async () => {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("Summary copied.");
    } catch {
      setCopyStatus("Copy failed. Select and copy the summary above.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookingModalTitle"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-3xl border border-pink-accent/50 bg-blush-light text-charcoal shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-pink-accent/40 bg-blush-soft px-6 pb-4 pt-6 sm:px-8">
          <div>
            <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.18em] text-pink-deep">
              {request.topic}
            </span>
            <h2
              id="bookingModalTitle"
              className="mt-1 font-serif text-2xl font-semibold text-charcoal sm:text-3xl"
            >
              Reserve at Excel Hotel
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation inquiry"
            className="rounded-full p-2 text-charcoal/70 transition hover:bg-black/10 hover:text-charcoal"
          >
            <span aria-hidden="true" className="text-2xl leading-none">
              ×
            </span>
          </button>
        </div>

        <form onSubmit={buildSummary} className="space-y-4 p-6 sm:p-8">
          <div>
            <label
              htmlFor="roomSelect"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
            >
              Room Category
            </label>
            <select
              ref={firstInputRef}
              id="roomSelect"
              value={roomId}
              onChange={(event) => {
                if (isRoomCategory(event.target.value)) {
                  setRoomId(event.target.value);
                }
              }}
              className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm font-medium text-charcoal focus:border-obsidian focus:outline-none"
            >
              {HOTEL_DATA.rooms.map((hotelRoom) => (
                <option key={hotelRoom.id} value={hotelRoom.id}>
                  {hotelRoom.name} (₦{hotelRoom.rateNaira.toLocaleString("en-NG")}
                  /night)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="checkInInput"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
              >
                Check-In Date
              </label>
              <input
                id="checkInInput"
                type="date"
                required
                min={today}
                value={checkIn}
                onChange={(event) => {
                  setCheckIn(event.target.value);
                  setSummary("");
                  setError("");
                }}
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-charcoal focus:border-obsidian focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="checkOutInput"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
              >
                Check-Out Date
              </label>
              <input
                id="checkOutInput"
                type="date"
                required
                min={minimumCheckOut}
                value={checkOut}
                onChange={(event) => {
                  setCheckOut(event.target.value);
                  setSummary("");
                  setError("");
                }}
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-charcoal focus:border-obsidian focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label
                htmlFor="guestsInput"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
              >
                Guests
              </label>
              <select
                id="guestsInput"
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-charcoal focus:border-obsidian focus:outline-none"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4+ Guests</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="guestNameInput"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
              >
                Your Name
              </label>
              <input
                id="guestNameInput"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Chidi Nwosu"
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-charcoal focus:border-obsidian focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="guestPhoneInput"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
            >
              Phone / WhatsApp
            </label>
            <input
              id="guestPhoneInput"
              type="tel"
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="e.g. +234 806 221 1509"
              className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-charcoal focus:border-obsidian focus:outline-none"
            />
          </div>

          <div
            className="flex items-center justify-between rounded-2xl border border-pink-accent/45 bg-blush-soft p-4"
            aria-live="polite"
          >
            <div>
              <div className="text-xs font-semibold text-charcoal">
                {nights || 1} night{(nights || 1) === 1 ? "" : "s"} stay estimate
              </div>
              <div className="text-[11px] text-charcoal/60">
                Indicative total · confirm with front desk
              </div>
            </div>
            <div className="text-lg font-bold text-charcoal">
              ₦{(room.rateNaira * (nights || 1)).toLocaleString("en-NG")}
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-800">
              {error}
            </p>
          )}

          {summary && (
            <div className="space-y-2.5 rounded-2xl border border-pink-accent/30 bg-obsidian p-4 text-xs text-white">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-pink-accent">
                  Stay Inquiry Ready
                </span>
                <span aria-live="polite" className="text-[11px] text-pink-accent">
                  {copyStatus}
                </span>
              </div>
              <pre className="whitespace-pre-wrap rounded-xl bg-white/[0.04] p-3 font-sans leading-relaxed text-white/80">
                {summary}
              </pre>
              <div className="flex flex-wrap gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-pink-accent px-4 py-2 text-xs font-bold text-obsidian transition hover:bg-white"
                >
                  Send via WhatsApp ↗
                </a>
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex items-center rounded-full border border-white/25 px-4 py-2 text-xs text-white transition hover:bg-white/10"
                >
                  Copy Summary
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-3 text-xs font-semibold text-charcoal/70 hover:text-charcoal"
            >
              Close
            </button>
            <button
              type="submit"
              className="rounded-full bg-obsidian px-6 py-3 text-xs font-semibold text-white shadow-md transition hover:bg-pink-deep sm:text-sm"
            >
              Build Stay Summary
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function BookingModal({
  isOpen,
  request,
  onClose,
}: BookingModalProps) {
  if (!isOpen) return null;

  return (
    <BookingForm
      key={`${request.topic}-${request.roomId ?? "standard"}-${request.checkIn ?? ""}-${request.checkOut ?? ""}`}
      request={request}
      onClose={onClose}
    />
  );
}
