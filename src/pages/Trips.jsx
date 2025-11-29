// src/pages/Trips.jsx
import React, { useState } from "react";
import { bookingCategories } from "../data/bookingCategories";
import BookingForm from "../components/BookingForm";
import FlightResultCard from "../components/FlightResultCard";
import MyTripsCard from "../components/MyTripsCard";
import FullTicketView from "../components/FullTicketView";
import ProblemLink from "../components/ProblemLink";
import AIPlanner from "../components/AIPlanner";
import { CalendarDays, Bot, ShieldCheck, Users, CloudRain } from "lucide-react";

const Trips = ({
  activeBookingCategory = "Flights",
  setActiveBookingCategory,
  bookingStep,
  setBookingStep, // "dashboard" | "checkout" | "ticket"
  aiForm,
  handleAIChange,
  handleAITripSubmit,
  aiStatus,
  aiResultHtml,
  aiLoading,
  tripCancelled,
  setTripCancelled,
  setActiveTab,
  setEditTicketOpen,
  setCancelTicketOpen,
}) => {
  // Local state to simulate results appearing after search
  const [showResults, setShowResults] = useState(false);

  // Passenger / guest details for checkout step & ticket view
    const [passenger, setPassenger] = useState(() => {
      const initial = {
        fullName: "",
        email: "",
        phone: "",
        document: "",
      };
  
      try {
        if (typeof window !== "undefined") {
          const raw = localStorage.getItem("lastFlightBookingPassenger");
          if (raw) {
            const saved = JSON.parse(raw);
            return { ...initial, ...saved };
          }
        }
      } catch {
        // ignore
      }
  
      return initial;
    });

  const handleSearch = () => {
    // In a real app, this would fetch data.
    // Here we just reveal the results section.
    setShowResults(true);
  };

  const handlePassengerChange = (field, value) => {
    setPassenger((prev) => ({ ...prev, [field]: value }));
  };

  const handleConfirmAndPay = (e) => {
    e.preventDefault();

    try {
      const booking = {
        ...passenger,
        category: activeBookingCategory, // 🔑 save what was booked
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("lastFlightBookingPassenger", JSON.stringify(booking));
    } catch {
      // ignore storage errors
    }

    // New booking should be "confirmed", not cancelled
    if (typeof setTripCancelled === "function") {
      setTripCancelled(false);
    }

    setBookingStep("ticket");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 pt-2">
      {/* Header Section with Dark Theme Background for Category Selector */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Trips
          </h1>
          <p className="text-slate-500 mt-1">
            Search, book and manage all your journeys.
          </p>
        </div>

        {/* Category Icons Row */}
        <div className="bg-[#0f172a] p-4 rounded-3xl shadow-xl overflow-x-auto no-scrollbar">
          <div className="flex gap-4 min-w-max">
            {bookingCategories.map((cat) => {
              const Icon = cat.icon;
              const active = activeBookingCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveBookingCategory(cat.id);
                    setBookingStep("dashboard");
                    setShowResults(false);
                  }}
                  className={`flex flex-col items-center justify-center gap-2 w-24 h-28 rounded-2xl transition-all border-2 ${
                    active
                      ? "bg-white border-white shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-105 z-10"
                      : "bg-[#1e293b] border-transparent hover:border-slate-600 hover:bg-[#334155]"
                  }`}
                >
                  <div
                    className={`p-2 rounded-xl ${
                      active
                        ? "bg-slate-900 text-white"
                        : "bg-transparent text-slate-400"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <span
                    className={`text-[10px] font-bold tracking-widest uppercase ${
                      active ? "text-slate-900" : "text-slate-400"
                    }`}
                  >
                    {cat.id}
                  </span>

                  {active && (
                    <div className="w-6 h-1 bg-teal-500 rounded-full mt-1" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* DASHBOARD VIEW */}
      {bookingStep === "dashboard" && (
        <div className="space-y-10 animate-fade-in">
          {/* 1. Booking Form */}
          <BookingForm category={activeBookingCategory} onSearch={handleSearch} />

          {/* 2. Results Section */}
          {showResults && (
            <div className="space-y-6 animate-slide-up">
              <h3 className="font-bold text-slate-900 flex items-center gap-2 text-xl">
                Available {activeBookingCategory}
                <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
                  3 Best Deals Found
                </span>
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Result Cards */}
                <div className="lg:col-span-8 space-y-4">
                  <FlightResultCard
                    onBook={() => setBookingStep("checkout")}
                    category={activeBookingCategory}
                  />
                  <FlightResultCard category={activeBookingCategory} secondary />
                </div>

                {/* Sidebar (My Trips) */}
                <div className="lg:col-span-4">
                  <MyTripsCard
                    onViewTicket={() => setBookingStep("ticket")}
                    cancelled={tripCancelled}
                  />
                </div>
              </div>
            </div>
          )}

          {/* 3. AI Planner Section */}
          {!showResults && (
            <AIPlanner
              form={aiForm}
              onChange={handleAIChange}
              onSubmit={handleAITripSubmit}
              status={aiStatus}
              resultHtml={aiResultHtml}
              loading={aiLoading}
            />
          )}

          {/* 4. Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <ProblemLink
              icon={CalendarDays}
              label="Crowd Calendar"
              onClick={() => setActiveTab("Crowd Calendar")}
            />
            <ProblemLink
              icon={Bot}
              label="AI Planner"
              onClick={() => {
                setActiveTab("Trips");
                setBookingStep("dashboard");
              }}
            />
            <ProblemLink
              icon={ShieldCheck}
              label="Safety Map"
              onClick={() => setActiveTab("Safety Map")}
            />
            <ProblemLink
              icon={Users}
              label="Local Guides"
              onClick={() => setActiveTab("Local Guides")}
            />
            <ProblemLink
              icon={CloudRain}
              label="Weather Alerts"
              onClick={() => setActiveTab("Weather Alerts")}
            />
          </div>
        </div>
      )}

      {/* CHECKOUT VIEW – passenger / guest details + Confirm & Pay */}
      {bookingStep === "checkout" && (
        <div className="space-y-8 animate-slide-up">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {activeBookingCategory === "Hotels"
                  ? "Guest details & payment"
                  : "Traveller details & payment"}
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Enter {activeBookingCategory === "Hotels" ? "guest" : "passenger"}{" "}
                information to confirm your booking.
              </p>
            </div>
            <button
              onClick={() => setBookingStep("dashboard")}
              className="text-sm text-slate-500 hover:text-slate-700 underline"
            >
              Back to results
            </button>
          </div>

          <form
            onSubmit={handleConfirmAndPay}
            className="bg-white rounded-3xl shadow-lg p-8 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600">
                  Full name
                </label>
                <input
                  required
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-slate-900"
                  value={passenger.fullName}
                  onChange={(e) =>
                    handlePassengerChange("fullName", e.target.value)
                  }
                  placeholder="As per government ID"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">
                  Email
                </label>
                <input
                  required
                  type="email"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-slate-900"
                  value={passenger.email}
                  onChange={(e) =>
                    handlePassengerChange("email", e.target.value)
                  }
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">
                  Phone number
                </label>
                <input
                  required
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-slate-900"
                  value={passenger.phone}
                  onChange={(e) =>
                    handlePassengerChange("phone", e.target.value)
                  }
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">
                  Passport / ID number
                </label>
                <input
                  required
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-slate-900"
                  value={passenger.document}
                  onChange={(e) =>
                    handlePassengerChange("document", e.target.value)
                  }
                  placeholder="Document number"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-100 pt-6 mt-2">
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase">
                  Fare summary
                </p>
                <p className="mt-2 text-sm text-slate-800">
                  Base fare: <span className="font-semibold">₹52,000</span>
                </p>
                <p className="text-sm text-slate-800">
                  Taxes &amp; fees: <span className="font-semibold">₹4,000</span>
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase">
                  Protection
                </p>
                <p className="mt-2 text-sm text-slate-800">
                  Trip protection &amp; free date change included.
                </p>
              </div>

              <div className="md:text-right">
                <p className="text-xs text-slate-500 font-semibold uppercase">
                  Total payable
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  ₹56,000
                </p>
                <p className="text-[11px] text-slate-400">
                  Including all taxes &amp; convenience fee.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-4">
              <p className="text-[11px] text-slate-500">
                By continuing, you agree to refund and cancellation policies of
                airline and Tourist.
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800"
              >
                Confirm &amp; Pay
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TICKET VIEW */}
      {bookingStep === "ticket" && (
        <FullTicketView
          category={activeBookingCategory}
          passengerName={passenger.fullName}
          onBack={() => setBookingStep("dashboard")}
          onEdit={() => setEditTicketOpen(true)}
          onCancel={() => setCancelTicketOpen(true)}
          cancelled={tripCancelled}
        />
      )}
    </div>
  );
};

export default Trips;
