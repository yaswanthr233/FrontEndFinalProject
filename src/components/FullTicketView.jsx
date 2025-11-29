// src/components/FullTicketView.jsx
import React from "react";
import { ArrowLeft, Plane, BedDouble, CheckCircle2, XCircle } from "lucide-react";

const ticketConfig = {
  Flights: {
    heading: "Flight to Tokyo",
    typeLabel: "PASSENGER",
    topOnTimeText: "On Time • Arriving 15:45",
    topCancelledText: "Flight Cancelled",
    fromCode: "JFK",
    fromCity: "New York",
    toCode: "HND",
    toCity: "Tokyo",
    cardSubtitle: "Singapore Airlines • SQ-421 • Economy",
    duration: "14h 15m",
    dateLabel: "10 Jun",
    timeLabel: "09:30 AM",
    gateLabel: "B12",
    seatLabel: "14A",
  },
  Hotels: {
    heading: "Hotel stay in Tokyo",
    typeLabel: "GUEST NAME",
    topOnTimeText: "Booking Confirmed • Pay at hotel",
    topCancelledText: "Booking Cancelled",
    hotelName: "Tokyo Central Hotel",
    hotelArea: "Shinjuku • 4★ • Free Wi-Fi",
    stayLabel: "01 – 06 Dec • 5 nights • 1 room",
    checkinDate: "01 Dec 2025",
    checkoutDate: "06 Dec 2025",
    roomType: "Deluxe Room",
    guests: "1 guest",
  },
};

const FullTicketView = ({
  category = "Flights",
  passengerName,
  onBack,
  onEdit,
  onCancel,
  cancelled = false,
}) => {
  const isFlight = category === "Flights";
  const cfg = ticketConfig[category] || ticketConfig.Flights;

  const displayName =
    passengerName && passengerName.trim().length > 0
      ? passengerName
      : "Guest Traveller";

  return (
    <div className="space-y-6">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Trips
      </button>

      {/* Heading */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          {cfg.heading}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Booking ID:{" "}
          <span className="font-semibold text-slate-900">PNR-8902</span>
        </p>
      </div>

      {/* Status bar */}
      <div className="bg-slate-900 text-white rounded-3xl px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              cancelled ? "bg-red-400" : "bg-emerald-400"
            }`}
          />
          <span>
            {cancelled ? cfg.topCancelledText : cfg.topOnTimeText}
          </span>
        </div>
        <button className="text-xs underline underline-offset-4">
          Refresh Status
        </button>
      </div>

      {/* Main ticket card */}
      <div className="bg-white rounded-[32px] shadow-lg overflow-hidden">
        {/* Top coloured section */}
        <div
          className={`px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 ${
            cancelled ? "bg-red-500" : "bg-emerald-500"
          } text-white`}
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
              {isFlight ? (
                <Plane className="w-5 h-5" />
              ) : (
                <BedDouble className="w-5 h-5" />
              )}
            </div>
            <div>
              {isFlight ? (
                <>
                  <div className="text-sm font-semibold">
                    Singapore Airlines
                  </div>
                  <div className="text-xs text-white/80 mt-1">
                    {cfg.cardSubtitle}
                  </div>
                </>
              ) : (
                <>
                  <div className="text-sm font-semibold">
                    {cfg.hotelName}
                  </div>
                  <div className="text-xs text-white/80 mt-1">
                    {cfg.hotelArea}
                  </div>
                </>
              )}
            </div>
          </div>

          {isFlight && (
            <div className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-white/10 border border-white/30 uppercase tracking-[0.18em]">
              {cancelled ? "CANCELLED" : "CONFIRMED"}
            </div>
          )}
        </div>

        {/* Middle route / stay info */}
        {isFlight ? (
          <div className="px-8 pt-6 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="text-5xl font-bold tracking-tight">
                {cfg.fromCode}
              </div>
              <div className="text-xs text-slate-500 uppercase mt-1">
                {cfg.fromCity}
              </div>
            </div>

            <div className="flex flex-col items-center">
              <Plane className="w-5 h-5 text-slate-400" />
              <div className="h-px w-32 bg-slate-200 my-2" />
              <div className="text-[11px] text-slate-500">{cfg.duration}</div>
            </div>

            <div className="text-right">
              <div className="text-5xl font-bold tracking-tight">
                {cfg.toCode}
              </div>
              <div className="text-xs text-slate-500 uppercase mt-1">
                {cfg.toCity}
              </div>
            </div>
          </div>
        ) : (
          <div className="px-8 pt-6 pb-4 space-y-2">
            <div className="text-sm font-semibold text-slate-700">
              {cfg.stayLabel}
            </div>
            <div className="text-xs text-slate-500">
              Room: {cfg.roomType} • {cfg.guests}
            </div>
          </div>
        )}

        <div className="border-t border-slate-100" />

        {/* Bottom details */}
        {isFlight ? (
          <div className="px-8 py-6 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase">
                  Date
                </div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {cfg.dateLabel}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase">
                  Time
                </div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {cfg.timeLabel}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase">
                  Gate
                </div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {cfg.gateLabel}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase">
                  Seat
                </div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {cfg.seatLabel}
                </div>
              </div>
            </div>

            <div className="border-t border-dashed border-slate-200 pt-4 mt-2 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[11px] font-semibold text-slate-600">
                  {displayName
                    .split(" ")
                    .map((s) => s[0]?.toUpperCase())
                    .join("") || "GT"}
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {cfg.typeLabel}
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {displayName}
                  </div>
                </div>
              </div>

              <div className="w-14 h-14 rounded-2xl border border-slate-200 flex items-center justify-center text-[10px] text-slate-500">
                QR
              </div>
            </div>
          </div>
        ) : (
          <div className="px-8 py-6 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase">
                  Check-in
                </div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {cfg.checkinDate}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase">
                  Check-out
                </div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {cfg.checkoutDate}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase">
                  Room
                </div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {cfg.roomType}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase">
                  Guests
                </div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {cfg.guests}
                </div>
              </div>
            </div>

            <div className="border-t border-dashed border-slate-200 pt-4 mt-2 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[11px] font-semibold text-slate-600">
                  {displayName
                    .split(" ")
                    .map((s) => s[0]?.toUpperCase())
                    .join("") || "GT"}
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {cfg.typeLabel}
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {displayName}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onEdit}
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  Modify booking
                </button>
                <button
                  type="button"
                  onClick={onCancel}
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-red-600 bg-red-50 border border-red-100"
                >
                  <XCircle className="w-3 h-3" />
                  Cancel booking
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FullTicketView;
