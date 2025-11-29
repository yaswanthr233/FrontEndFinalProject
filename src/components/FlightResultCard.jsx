// src/components/FlightResultCard.jsx
import React from "react";
import {
  Plane,
  BedDouble,
  Train,
  Bus,
  Car,
  Ship,
  Home,
  Camera,
  FileText,
} from "lucide-react";

const categoryConfig = {
  Flights: {
    icon: Plane,
    label: "Flight",
    title: "Delhi → Tokyo",
    subtitle: "Non-stop • Economy",
    meta: "01 Dec 2025 • 09:30 AM • 6h 15m",
    tag: "Best price today",
    price: "₹52,000",
    cta: "Book Flight",
  },
  Hotels: {
    icon: BedDouble,
    label: "Hotel",
    title: "Tokyo Central Hotel",
    subtitle: "Shinjuku • 4★ • Free Wi-Fi",
    meta: "01 Dec – 06 Dec • 5 nights • 1 room",
    tag: "Breakfast included",
    price: "₹8,500 / night",
    cta: "Book Hotel",
  },
  Homestays: {
    icon: Home,
    label: "Homestay",
    title: "Cozy Tokyo Studio",
    subtitle: "Entire place • Kitchen • Wi-Fi",
    meta: "01 Dec – 06 Dec • 2 guests",
    tag: "Superhost",
    price: "₹6,200 / night",
    cta: "Book Homestay",
  },
  Packages: {
    icon: Camera,
    label: "Package",
    title: "Tokyo Essentials 5N/6D",
    subtitle: "Flights + Hotel + City Tours",
    meta: "Daily departures • Guided",
    tag: "Most booked",
    price: "₹78,000 / person",
    cta: "View Package",
  },
  Trains: {
    icon: Train,
    label: "Train",
    title: "Delhi → Mumbai",
    subtitle: "AC 3-Tier • Overnight",
    meta: "01 Dec • 07:30 PM • 12h 10m",
    tag: "Lower berths available",
    price: "₹1,850",
    cta: "Book Train",
  },
  Buses: {
    icon: Bus,
    label: "Bus",
    title: "Hyderabad → Bangalore",
    subtitle: "Sleeper • AC",
    meta: "01 Dec • 10:00 PM • 9h 30m",
    tag: "Free cancellation",
    price: "₹1,200",
    cta: "Book Bus",
  },
  Cabs: {
    icon: Car,
    label: "Cab",
    title: "Airport pickup – Tokyo (HND)",
    subtitle: "Sedan • 3 pax • 2 bags",
    meta: "Meet & greet at arrivals",
    tag: "Fixed price",
    price: "₹3,000",
    cta: "Book Cab",
  },
  Tours: {
    icon: Camera,
    label: "Tour",
    title: "Tokyo City Sightseeing",
    subtitle: "Full-day guided tour",
    meta: "Hotel pickup • English guide",
    tag: "Limited seats",
    price: "₹5,500 / person",
    cta: "Book Tour",
  },
  Visa: {
    icon: FileText,
    label: "Visa",
    title: "Japan Tourist Visa",
    subtitle: "Document verification + submission",
    meta: "Processing 10–15 working days",
    tag: "End-to-end support",
    price: "₹6,000",
    cta: "Apply Visa",
  },
  Cruise: {
    icon: Ship,
    label: "Cruise",
    title: "Tokyo Bay Night Cruise",
    subtitle: "Dinner • Live music",
    meta: "Daily • 3 hrs • Boarding 7 PM",
    tag: "Window seats available",
    price: "₹9,800 / person",
    cta: "Book Cruise",
  },
};

const FlightResultCard = ({
  category = "Flights",
  secondary = false,
  onBook,
}) => {
  const cfg = categoryConfig[category] || categoryConfig.Flights;
  const Icon = cfg.icon;

  // Slightly different text for the secondary card
  const suffix = secondary ? " (flexible fare)" : "";

  return (
    <div className="bg-white rounded-3xl shadow-md border border-slate-100 px-5 py-4 md:px-6 md:py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      {/* Left section: main info */}
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5" />
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              {cfg.label}
            </span>
            {!secondary && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[10px] font-semibold text-emerald-700">
                {cfg.tag}
              </span>
            )}
          </div>

          <h3 className="text-base md:text-lg font-semibold text-slate-900">
            {cfg.title}
            {suffix}
          </h3>

          <p className="text-xs md:text-sm text-slate-500">{cfg.subtitle}</p>

          <p className="text-[11px] md:text-xs text-slate-400">{cfg.meta}</p>
        </div>
      </div>

      {/* Right section: price & CTA */}
      <div className="flex flex-col items-start md:items-end gap-2 md:min-w-[180px]">
        <div className="text-sm text-slate-500">Starting from</div>
        <div className="text-xl md:text-2xl font-bold text-slate-900">
          {cfg.price}
        </div>

        <button
          type="button"
          onClick={onBook}
          className="mt-1 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 focus:outline-none"
        >
          {cfg.cta}
        </button>

        {!secondary && (
          <div className="text-[10px] text-slate-400">
            Free cancellation • No hidden fees
          </div>
        )}
      </div>
    </div>
  );
};

export default FlightResultCard;
