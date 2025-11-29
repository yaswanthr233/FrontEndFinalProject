// src/components/FlightSearch.jsx
import React, { useState } from "react";

function FlightSearch({ setBookingStep, onSearch }) {
  const [from, setFrom] = useState("Delhi");
  const [to, setTo] = useState("Tokyo");
  const [departure, setDeparture] = useState("2025-12-01");
  const [returnDate, setReturnDate] = useState("2025-12-06");
  const [travellers, setTravellers] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page refresh

    const searchData = {
      from,
      to,
      departure,
      returnDate,
      travellers,
    };

    // store so ticket / result components can read it if needed
    try {
      localStorage.setItem("flightSearch", JSON.stringify(searchData));
    } catch {
      // ignore
    }

    // optional callback from Trips page
    if (typeof onSearch === "function") {
      onSearch(searchData);
    }

    // 🔑 switch to ticket step so tickets are shown
    if (typeof setBookingStep === "function") {
      setBookingStep("ticket");
    }
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-[32px] shadow-lg px-8 py-8 flex flex-col gap-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-emerald-600">
              FLIGHTS BOOKING
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-slate-900">
              Search best flights deals
            </h2>
          </div>

          <div className="hidden md:flex gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600">
              Free cancellation
            </span>
            <span className="px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600">
              Transparent pricing
            </span>
          </div>
        </div>

        {/* Inputs row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-2">
          {/* FROM */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500">
              FROM
            </label>
            <div className="mt-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800">
              <input
                className="bg-transparent outline-none w-full"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="Delhi"
              />
            </div>
          </div>

          {/* TO */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500">
              TO
            </label>
            <div className="mt-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800">
              <input
                className="bg-transparent outline-none w-full"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="Tokyo"
              />
            </div>
          </div>

          {/* DEPARTURE */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500">
              DEPARTURE
            </label>
            <div className="mt-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 flex items-center justify-between">
              <input
                type="date"
                className="bg-transparent outline-none w-full"
                value={departure}
                onChange={(e) => setDeparture(e.target.value)}
              />
            </div>
          </div>

          {/* RETURN */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500">
              RETURN
            </label>
            <div className="mt-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 flex items-center justify-between">
              <input
                type="date"
                className="bg-transparent outline-none w-full"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
          </div>

          {/* TRAVELLERS & CLASS */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500">
              TRAVELLERS &amp; CLASS
            </label>
            <div className="mt-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800">
              <input
                type="number"
                min={1}
                className="bg-transparent outline-none w-full"
                value={travellers}
                onChange={(e) =>
                  setTravellers(Number(e.target.value || 1))
                }
              />
            </div>
          </div>
        </div>

        {/* Bottom row – offers + button */}
        <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              className="px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600"
            >
              Student offers
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600"
            >
              Price alerts
            </button>
          </div>

          <button
            type="submit"
            className="self-end flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 focus:outline-none"
          >
            Search Flights
          </button>
        </div>
      </form>
    </div>
  );
}

export default FlightSearch;
