// src/components/MyTripsCard.jsx
import React, { useState } from "react";
import { Plane } from "lucide-react";

const MyTripsCard = ({ onViewTicket, cancelled = false }) => {
  const [trip] = useState(() => {
    try {
      const rawSearch = localStorage.getItem("lastBookingSearch");
      const rawPassenger = localStorage.getItem("lastFlightBookingPassenger");

      if (rawSearch && rawPassenger) {
        const search = JSON.parse(rawSearch);
        const passenger = JSON.parse(rawPassenger);

        return {
          category: search.category || "Flights",
          from: search.from || "New York",
          to: search.to || "Tokyo",
          departure: search.departure || "2025-06-10",
          returnDate: search.returnDate || "2025-06-11",
          travellers: search.travellers || 1,
          name: passenger.fullName || "Guest Traveller",
        };
      }
    } catch {
      // ignore parse errors
    }
    return null;
  });

  if (!trip) {
    // No booking stored yet – show an empty state
    return (
      <div className="bg-white rounded-3xl shadow-md border border-dashed border-slate-200 p-6 flex flex-col items-center justify-center text-center">
        <p className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
          My Trips
        </p>
        <p className="mt-2 text-sm text-slate-500">
          No upcoming bookings yet.
        </p>
        <p className="text-xs text-slate-400 mt-1">
          Search and confirm a trip to see it here.
        </p>
      </div>
    );
  }

  const statusLabel = cancelled ? "Cancelled" : "Confirmed";
  const statusClass = cancelled
    ? "bg-red-50 text-red-600"
    : "bg-emerald-50 text-emerald-700";

  return (
    <div className="bg-white rounded-3xl shadow-md border border-slate-100 p-6 space-y-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
            Upcoming Trip
          </p>
          <p className="mt-1 text-base font-semibold text-slate-900">
            {trip.from} → {trip.to}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {trip.category} • {trip.travellers}{" "}
            {trip.travellers === 1 ? "traveller" : "travellers"}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-[11px] font-semibold ${statusClass}`}
        >
          {statusLabel}
        </span>
      </div>

      <div className="flex items-center justify-between text-sm text-slate-700">
        <div>
          <div className="text-sm font-semibold">
            {trip.departure || "10 Jun"}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Departure date
          </div>
        </div>

        <div className="flex flex-col items-center text-[11px] text-slate-500">
          <Plane className="w-4 h-4 mb-1 text-slate-400" />
          <span>Duration • 14h 15m</span>
        </div>

        <div className="text-right">
          <div className="text-sm font-semibold">
            {trip.returnDate || "11 Jun"}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Return date
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onViewTicket}
        className="mt-2 w-full text-sm font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-2xl py-2.5"
      >
        View full ticket
      </button>

      <div className="border-t border-slate-100 pt-3 mt-1">
        <p className="text-[11px] font-semibold text-slate-500 uppercase">
          Traveller
        </p>
        <p className="text-sm font-semibold text-slate-900 mt-0.5">
          {trip.name}
        </p>
      </div>
    </div>
  );
};

export default MyTripsCard;
