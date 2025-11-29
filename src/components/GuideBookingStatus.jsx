import React from "react";
import { CheckCircle2, Plane, Hotel, Users } from "lucide-react";

const GuideBookingStatus = ({ guideBooking, hotelBooking, tripCancelled }) => {
  const hasAny =
    !!guideBooking || !!hotelBooking || typeof tripCancelled === "boolean";

  if (!hasAny) return null;

  const flightStatus = tripCancelled ? "Cancelled" : "Confirmed";

  // Helper to format date
  const formatDate = (dateStr) => {
    if (!dateStr) return "Coming up";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="fixed bottom-4 right-4 w-full max-w-sm z-40 animate-slide-up">
      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 p-4 space-y-3">
        
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">
          Trip Status
        </p>

        {/* Flight Status */}
        <div className="flex items-center gap-3 text-sm group">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${tripCancelled ? 'bg-red-50 text-red-500' : 'bg-slate-900 text-white'}`}>
            <Plane className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-0.5">
              <p className="font-bold text-slate-900 text-xs">Flight to Tokyo</p>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  tripCancelled
                    ? "bg-red-50 text-red-600 border border-red-100"
                    : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                }`}
              >
                {flightStatus}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              SQ‑421 • 10 Jun 2025 • Economy
            </p>
          </div>
        </div>

        {/* Hotel Booking */}
        {hotelBooking && (
          <div className="flex items-center gap-3 text-sm">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Hotel className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <p className="font-bold text-slate-900 text-xs truncate pr-2">
                  {hotelBooking.name}
                </p>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 capitalize">
                  {hotelBooking.status || "Booked"}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate">
                {hotelBooking.city} • {hotelBooking.nights} nights • {hotelBooking.guests} guests
              </p>
            </div>
          </div>
        )}

        {/* Guide Booking - Enhanced with new details */}
        {guideBooking && (
          <div className="flex items-center gap-3 text-sm">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100">
              <Users className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <p className="font-bold text-slate-900 text-xs truncate pr-2">
                  {guideBooking.name}
                </p>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Confirmed
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate">
                {formatDate(guideBooking.date)} • {guideBooking.hours || 4} hrs • {guideBooking.guests || 2} ppl
                {guideBooking.totalCost && (
                  <span className="text-slate-400"> • Paid ${guideBooking.totalCost + 5}</span>
                )}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuideBookingStatus;