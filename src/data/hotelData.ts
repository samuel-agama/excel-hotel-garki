export type RoomCategory = "standard" | "superior" | "executive" | "suite";

export interface HotelRoom {
  id: RoomCategory;
  category: RoomCategory;
  name: string;
  rateNaira: number;
  specs: string;
  description: string;
  image: string;
}

export interface DiningOption {
  label: string;
  headline: string;
  body: string;
  cta: string;
  topic: string;
  image: string;
}

export interface HotelPackage {
  tag: string;
  title: string;
  description: string;
  cta: string;
  topic: string;
}

export interface HotelData {
  brand: string;
  district: string;
  address: string;
  phones: readonly [string, string, string];
  whatsappNumber: string;
  heroSlides: readonly { image: string; alt: string }[];
  rooms: readonly HotelRoom[];
  diningOptions: Readonly<Record<"breakfast" | "mains" | "lounge", DiningOption>>;
  amenities: readonly string[];
  packages: readonly HotelPackage[];
}

export const HOTEL_DATA = {
  brand: "Excel Hotel",
  district: "Garki, Abuja",
  address: "Okemesi Crescent, by Old CBN, off Mohammed Buhari Way, Garki, Abuja",
  phones: ["+234 806 221 1509", "+234 803 333 5858", "08115599988"],
  whatsappNumber: "2348062211509",
  heroSlides: [
    {
      image:
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=2000&q=80",
      alt: "Guest room interior in Garki, Abuja",
    },
    {
      image:
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=2000&q=80",
      alt: "Executive guest room in Garki, Abuja",
    },
    {
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2000&q=80",
      alt: "Lounge and dining at Excel Hotel",
    },
  ],
  rooms: [
    {
      id: "standard",
      category: "standard",
      name: "Standard Room",
      rateNaira: 45000,
      specs: "Air-Conditioned · En-Suite · Cable TV",
      description:
        "A practical, air-conditioned room suited to solo visitors and quick Garki business trips off Mohammed Buhari Way.",
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "superior",
      category: "superior",
      name: "Superior Room",
      rateNaira: 47000,
      specs: "Extra Space · Air-Conditioned · En-Suite",
      description:
        "Added room to unwind after busy meetings in Garki, with comfortable bedding and en-suite bathroom amenities.",
      image:
        "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "executive",
      category: "executive",
      name: "Executive Room",
      rateNaira: 52000,
      specs: "Spacious Layout · Work Desk · En-Suite",
      description:
        "Upgraded comfort tailored for executives and multi-night stays near Old CBN and central Abuja.",
      image:
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "suite",
      category: "suite",
      name: "Excel Suite",
      rateNaira: 75000,
      specs: "Living Space · Air-Conditioned · En-Suite",
      description:
        "A generous suite layout with extra seating and room to spread out during longer Garki visits.",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    },
  ],
  diningOptions: {
    breakfast: {
      label: "Morning Plates",
      headline: "Fresh morning plates to start your Garki day.",
      body:
        "Enjoy warm breakfast dishes, eggs, toast, and hot beverages prepared fresh in-house before heading to meetings or errands across central Abuja.",
      cta: "Plan Stay + Breakfast",
      topic: "Morning Dining & Stay Inquiry",
      image:
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
    },
    mains: {
      label: "Nigerian & Grill",
      headline: "Hearty Nigerian classics and grilled plates served on-site.",
      body:
        "From savory local dishes to filling evening mains, our kitchen keeps dining simple and convenient without leaving the property.",
      cta: "Inquire About Dining",
      topic: "Restaurant & Meal Inquiry",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    },
    lounge: {
      label: "Bar & Lounge",
      headline: "Unwind with chilled drinks and a relaxed lounge atmosphere.",
      body:
        "Step into the bar and lounge after a long day in Garki for refreshments, light bites, and easy conversation.",
      cta: "Reserve Lounge & Stay",
      topic: "Bar & Lounge Stay Inquiry",
      image:
        "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80",
    },
  },
  amenities: [
    "24-hour front desk and on-site security",
    "Air-conditioned rooms",
    "En-suite bathrooms and cable TV",
    "On-site restaurant, bar, and lounge",
    "Compound parking",
    "Wi-Fi",
    "Small meeting options",
  ],
  packages: [
    {
      tag: "Corporate Weekday",
      title: "Garki Business Stay",
      description:
        "Ideal for mid-week government, banking, and corporate visits near Old CBN, with fast front-desk check-in and on-site dining access.",
      cta: "Inquire Corporate Stay",
      topic: "Corporate Weekday Stay Inquiry",
    },
    {
      tag: "Weekend Escape",
      title: "Weekend Garki Rest",
      description:
        "Quiet, air-conditioned rooms with in-house restaurant and bar lounge access for a relaxed Abuja weekend.",
      cta: "Inquire Weekend Stay",
      topic: "Weekend Garki Escape Inquiry",
    },
    {
      tag: "Direct Priority",
      title: "Direct Front-Desk Stay",
      description:
        "Connect directly with Excel Hotel’s front desk or WhatsApp line for room availability and arrival assistance.",
      cta: "Request Direct Stay",
      topic: "Direct Front-Desk Stay Inquiry",
    },
  ],
} satisfies HotelData;
