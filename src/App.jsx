// src/App.jsx
import React, { useState, useMemo, useEffect } from "react";

// Layout
import MainLayout from "./layout/MainLayout";

// Pages
import Overview from "./pages/Overview";
import Trips from "./pages/Trips";
import CrowdCalendar from "./pages/CrowdCalendar";
import SafetyMap from "./pages/SafetyMap";
import LocalGuides from "./pages/LocalGuides";
import WeatherAlerts from "./pages/WeatherAlerts";

import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/SignUp";

// Components
import Modal from "./components/Modal";
import Row from "./components/Row";
import { Info, CheckCircle2, X } from "lucide-react";

// Auth
import { useAuth } from "./context/AuthContext";

// Simple offline fallback plan generator
function buildFallbackPlan(form) {
  const f = form || {};
  const dest = f.destination || "your destination";
  const travellers = f.travellers || 1;
  const tripType = f.tripType || "General";
  const start = f.startDate || "";
  const end = f.endDate || "";
  const budget =
    typeof f.budget !== "undefined" && f.budget !== ""
      ? `$${f.budget}`
      : "your budget";

  const interests = f.interests && f.interests.trim() ? f.interests.trim() : "sightseeing and local cuisine";

  const parts = [];
  parts.push(`Basic trip plan for ${dest}`);
  parts.push("");
  parts.push(`Travelers: ${travellers} (${tripType})`);
  if (start || end) {
    parts.push(`Dates: ${start || "TBD"} → ${end || "TBD"}`);
  }
  parts.push(`Budget per person: ${budget}`);
  parts.push("");
  parts.push("Day 1: Arrival and orientation — settle in, take a short walking tour of the main neighborhood and try a recommended local dish.");
  parts.push("Day 2: Visit the main cultural or sightseeing highlights in the morning, explore a market or neighborhood in the afternoon.");
  parts.push("Day 3: Take a half-day or full-day excursion to a nearby attraction (book ahead if needed).");
  parts.push(`Day 4: Activities based on interests — ${interests}.`);
  parts.push("");
  parts.push("Practical tips:");
  parts.push("- Prebook popular attractions where possible.");
  parts.push("- Use public transit or reputable ride services.");
  parts.push("- Carry a small amount of local currency and a copy of important documents.");
  parts.push("");
  parts.push("Enjoy your trip!");

  return parts.join("\n");
}


function App() {
  const { user, authLoading, logout } = useAuth();

  const [authScreen, setAuthScreen] = useState("login"); // "login" | "signup"

  // Active page/tab in the dashboard
  const [activeTab, setActiveTab] = useState("Overview");

  // Mobile nav toggle
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Booking flow (Trips page)  "dashboard" | "checkout" | "ticket"
  const [activeBookingCategory, setActiveBookingCategory] =
    useState("Flights");
  const [bookingStep, setBookingStep] = useState("dashboard");

  // AI Planner state
  const [aiForm, setAiForm] = useState({
    destination: "Tokyo, Japan",
    travellers: 1,
    tripType: "Solo",
    budget: 2000,
    startDate: "",
    endDate: "",
    riskPreference: "Balanced safety and experience",
    interests: "",
  });
  const [aiStatus, setAiStatus] = useState("");
  const [aiResultHtml, setAiResultHtml] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // Ticket modals
  const [editTicketOpen, setEditTicketOpen] = useState(false);
  const [cancelTicketOpen, setCancelTicketOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [tripCancelled, setTripCancelled] = useState(false);

  // Guide booking (Local Guides)
  const [guideBooking, setGuideBooking] = useState(null);

  // Hotel booking (Overview → Recommended Hotels)
  const [hotelBooking, setHotelBooking] = useState(null);

  // Load existing bookings from localStorage
  useEffect(() => {
    try {
      const rawGuide = localStorage.getItem("guideBooking");
      if (rawGuide) setGuideBooking(JSON.parse(rawGuide));

      const rawHotel = localStorage.getItem("hotelBooking");
      if (rawHotel) setHotelBooking(JSON.parse(rawHotel));
    } catch {
      // ignore
    }
  }, []);

  // Persist guide booking
  useEffect(() => {
    try {
      if (guideBooking) {
        localStorage.setItem("guideBooking", JSON.stringify(guideBooking));
      } else {
        localStorage.removeItem("guideBooking");
      }
    } catch {
      // ignore
    }
  }, [guideBooking]);

  // Persist hotel booking
  useEffect(() => {
    try {
      if (hotelBooking) {
        localStorage.setItem("hotelBooking", JSON.stringify(hotelBooking));
      } else {
        localStorage.removeItem("hotelBooking");
      }
    } catch {
      // ignore
    }
  }, [hotelBooking]);

  // Dynamic page title (header)
  const pageTitle = useMemo(() => activeTab, [activeTab]);

  // -------- AI Planner handlers --------
  const handleAIChange = (field, value) => {
    setAiForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleAITripSubmit = async (e) => {
  e.preventDefault();
  setAiLoading(true);
  setAiStatus("Contacting AI planner...");
  setAiResultHtml("");

  const payload = {
    destination: aiForm.destination,
    travellers: aiForm.travellers,
    tripType: aiForm.tripType,
    startDate: aiForm.startDate,
    endDate: aiForm.endDate,
    budgetPerPerson: aiForm.budget,
    riskPreference: aiForm.riskPreference,
    interests: aiForm.interests,
  };

  try {
    const res = await fetch(
      "https://jetofo2439.app.n8n.cloud/webhook/aff8baa2-421d-4887-bcb8-2e358907a921",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const raw = await res.text();
    let displayText = (raw || "").trim();

    // Try to parse JSON and pull a plan field if present
    try {
      const json = JSON.parse(raw);
      if (json && typeof json === "object") {
        if (typeof json.plan === "string" && json.plan.trim().length > 0) {
          displayText = json.plan.trim();
        } else if (typeof json.text === "string" && json.text.trim().length > 0) {
          displayText = json.text.trim();
        }
      }
    } catch {
      // not JSON – use raw text
    }

    // If still nothing came back, use fallback plan
    if (!displayText) {
      displayText = buildFallbackPlan(aiForm);
      setAiStatus(
        "AI service returned an empty response – showing a basic offline plan."
      );
    } else {
      setAiStatus("AI trip plan generated below.");
    }

    const html = displayText
      .replace(/```/g, "") // strip code fences if any
      .replace(/\n{2,}/g, "<br><br>")
      .replace(/\n/g, "<br>");

    setAiResultHtml(html);
  } catch (err) {
    console.error(err);

    // On network error, also fall back to offline plan
    const fallback = buildFallbackPlan(aiForm);
    const html = fallback
      .replace(/\n{2,}/g, "<br><br>")
      .replace(/\n/g, "<br>");

    setAiResultHtml(html);
    setAiStatus(
      "Couldn't contact AI server – showing a basic offline trip plan instead."
    );
  } finally {
    setAiLoading(false);
  }
};


  // -------- Ticket actions --------
  const confirmEditTicket = () => {
    setEditTicketOpen(false);
    setSuccessOpen(true);
  };

  const confirmCancel = () => {
    setCancelTicketOpen(false);
    setTripCancelled(true); // mark cancelled
    setSuccessOpen(true);
  };

  // -------- Page switching (tabs) --------
  let content = null;

  if (activeTab === "Overview") {
    content = (
      <Overview
        setActiveTab={setActiveTab}
        setBookingStep={setBookingStep}
        hotelBooking={hotelBooking}
        setHotelBooking={setHotelBooking}
        tripStatus={tripCancelled ? "Cancelled" : "Confirmed"}
      />
    );
  } else if (activeTab === "Trips") {
    content = (
      <Trips
        activeBookingCategory={activeBookingCategory}
        setActiveBookingCategory={setActiveBookingCategory}
        bookingStep={bookingStep}
        setBookingStep={setBookingStep}
        aiForm={aiForm}
        handleAIChange={handleAIChange}
        handleAITripSubmit={handleAITripSubmit}
        aiStatus={aiStatus}
        aiResultHtml={aiResultHtml}
        aiLoading={aiLoading}
        tripCancelled={tripCancelled}
        setTripCancelled={setTripCancelled}
        setActiveTab={setActiveTab}
        setEditTicketOpen={setEditTicketOpen}
        setCancelTicketOpen={setCancelTicketOpen}
      />
    );
  } else if (activeTab === "Crowd Calendar") {
    content = <CrowdCalendar onPlanTrip={() => setActiveTab("Trips")} />;
  } else if (activeTab === "Safety Map") {
    content = <SafetyMap />;
  } else if (activeTab === "Local Guides") {
    content = (
      <LocalGuides
        guideBooking={guideBooking}
        setGuideBooking={setGuideBooking}
      />
    );
  } else if (activeTab === "Weather Alerts") {
    content = <WeatherAlerts />;
  } else if (activeTab === "Budget") {
    content = <Budget />;
  }

  // -------- AUTH GATE --------
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 rounded-full border-2 border-slate-300 border-t-slate-900 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">
        {authScreen === "login" ? (
          <Login switchToSignup={() => setAuthScreen("signup")} />
        ) : (
          <Signup switchToLogin={() => setAuthScreen("login")} />
        )}
      </div>
    );
  }

  // -------- MAIN APP WHEN LOGGED IN --------
  return (
    <>
      {/* Edit Ticket Modal */}
      {editTicketOpen && (
        <Modal onClose={() => setEditTicketOpen(false)}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-slate-900">
              Modify Booking
            </h3>
            <button
              onClick={() => setEditTicketOpen(false)}
              className="p-2 rounded-full hover:bg-slate-50 text-slate-400 hover:text-slate-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5" />
              <p className="text-sm text-blue-800">
                You can change dates or upgrade seats. Price difference applies.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-2">
                  New Date
                </label>
                <input
                  type="date"
                  defaultValue="2025-06-12"
                  className="w-full p-3 bg-slate-50 rounded-xl font-bold text-slate-700"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-2">
                  Seat Class
                </label>
                <select className="w-full p-3 bg-slate-50 rounded-xl font-bold text-slate-700">
                  <option>Economy</option>
                  <option>Premium Economy (+ $150)</option>
                  <option>Business (+ $400)</option>
                </select>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 mt-4">
              <Row label="Current Fare" value="$850" />
              <Row label="New Fare" value="$850" />
              <Row label="Change Fee" value="$50" />

              <div className="flex justify-between items-center text-lg font-bold text-teal-600 mt-2">
                <span>Payable Difference</span>
                <span>$50</span>
              </div>
            </div>

            <button
              onClick={confirmEditTicket}
              className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800"
            >
              Confirm Changes &amp; Pay $50
            </button>
          </div>
        </Modal>
      )}

      {/* Cancel Ticket Modal */}
      {cancelTicketOpen && (
        <Modal onClose={() => setCancelTicketOpen(false)}>
          <div className="p-8 pb-0 text-center">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
              <Info className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Cancel Flight to Tokyo?
            </h3>
            <p className="text-sm text-slate-500">SQ-421 • 10 Jun, 2025</p>
          </div>

          <div className="p-8">
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-6 text-sm">
              <Row label="Total Paid" value="$850.00" />
              <Row
                label="Airline Penalty"
                value="- $150.00"
                valueClass="text-red-500"
              />
              <Row
                label="Service Fee"
                value="- $20.00"
                valueClass="text-red-500"
              />
              <div className="border-t border-slate-200 my-2" />
              <Row label="Refund Amount" value="$680.00" bold />
              <p className="text-[10px] text-slate-400 mt-2">
                Refund will be credited to original source within 5–7 days.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setCancelTicketOpen(false)}
                className="flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50"
              >
                Keep Ticket
              </button>

              <button
                onClick={confirmCancel}
                className="flex-1 py-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Generic Success Modal */}
      {successOpen && (
        <Modal onClose={() => setSuccessOpen(false)}>
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-5 text-emerald-500 border border-emerald-100">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Success
            </h3>
            <p className="text-slate-500 text-sm mb-8">
              Action completed successfully.
            </p>

            <button
              onClick={() => setSuccessOpen(false)}
              className="w-full py-3.5 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </Modal>
      )}

      {/* Main layout (sidebar + header) */}
      <MainLayout
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMobileNavOpen={isMobileNavOpen}
        setIsMobileNavOpen={setIsMobileNavOpen}
        pageTitle={pageTitle}
        onLogout={logout}
      >
        {content}
      </MainLayout>
    </>
  );
}

export default App;
