// src/pages/LocalGuides.jsx
import React, { useState } from "react";
import {
  MapPin,
  Star,
  Users,
  Phone,
  CalendarClock,
  MessageCircle,
  XCircle,
} from "lucide-react";

const sampleGuides = [
  {
    id: 1,
    name: "Hiro Tanaka",
    city: "Tokyo",
    rating: 4.9,
    reviews: 128,
    languages: ["English", "Japanese"],
    speciality: "Hidden food streets & anime districts",
    pricePerHour: 1200,
  },
  {
    id: 2,
    name: "Aiko Suzuki",
    city: "Kyoto",
    rating: 4.8,
    reviews: 94,
    languages: ["English", "Japanese"],
    speciality: "Temples, shrines & traditions",
    pricePerHour: 1100,
  },
  {
    id: 3,
    name: "Kenji Mori",
    city: "Osaka",
    rating: 4.7,
    reviews: 76,
    languages: ["English"],
    speciality: "Nightlife & street food tours",
    pricePerHour: 1000,
  },
];

const LocalGuides = ({ guideBooking, setGuideBooking }) => {
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [form, setForm] = useState({
    date: "",
    hours: 4,
    travellers: 2,
    phone: "",
    notes: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openBookingForm = (guide) => {
    setSelectedGuide(guide);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedGuide) return;

    const booking = {
      id: Date.now(),
      guideId: selectedGuide.id,
      guideName: selectedGuide.name,
      city: selectedGuide.city,
      date: form.date,
      hours: form.hours,
      travellers: form.travellers,
      phone: form.phone,
      notes: form.notes,
      pricePerHour: selectedGuide.pricePerHour,
      status: "Confirmed",
    };

    setGuideBooking(booking);

    // reset form but keep guide selected so status matches
    setForm({
      date: "",
      hours: 4,
      travellers: 2,
      phone: "",
      notes: "",
    });
    setSelectedGuide(null);
  };

  const cancelGuideBooking = () => {
    setGuideBooking(null);
  };

  const totalCost =
    selectedGuide && form.hours
      ? selectedGuide.pricePerHour * Number(form.hours || 0)
      : 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 pt-2">
      {/* Page header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Local Guides
        </h1>
        <p className="text-slate-500 text-sm">
          Book trusted local experts for personalised city tours, food walks and
          more.
        </p>
      </div>

      {/* Booking status */}
      {guideBooking && (
        <div className="bg-white rounded-3xl shadow-md border border-slate-100 p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-500 uppercase">
              Guide booking status
            </p>
            <p className="text-sm font-semibold text-slate-900">
              {guideBooking.guideName} • {guideBooking.city}
            </p>
            <p className="text-xs text-slate-500">
              {guideBooking.date || "Date not set"} • {guideBooking.hours} hrs •{" "}
              {guideBooking.travellers} travellers
            </p>
            <p className="text-xs text-slate-400">
              Contact: {guideBooking.phone || "not provided"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
              {guideBooking.status || "Confirmed"}
            </span>
            <button
              type="button"
              onClick={cancelGuideBooking}
              className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-red-600 bg-red-50 border border-red-100"
            >
              <XCircle className="w-3 h-3" />
              Cancel booking
            </button>
          </div>
        </div>
      )}

      {/* Guides list */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {sampleGuides.map((guide) => (
          <div
            key={guide.id}
            className="bg-white rounded-3xl shadow-md border border-slate-100 p-5 space-y-3 flex flex-col"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {guide.name}
                </p>
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{guide.city}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs text-amber-500">
                <Star className="w-3 h-3 fill-amber-400" />
                <span>{guide.rating}</span>
                <span className="text-slate-400">
                  ({guide.reviews} reviews)
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              {guide.speciality}
            </p>

            <div className="flex flex-wrap gap-2 text-[11px] text-slate-500">
              <span className="px-2 py-1 rounded-full bg-slate-50 border border-slate-100 flex items-center gap-1">
                <Users className="w-3 h-3" />
                Small groups
              </span>
              <span className="px-2 py-1 rounded-full bg-slate-50 border border-slate-100 flex items-center gap-1">
                <CalendarClock className="w-3 h-3" />
                3–6 hrs
              </span>
              <span className="px-2 py-1 rounded-full bg-slate-50 border border-slate-100 flex items-center gap-1">
                <Phone className="w-3 h-3" />
                Live support
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between text-sm font-semibold text-slate-900">
              <span>₹{guide.pricePerHour} / hour</span>
              <button
                type="button"
                onClick={() => openBookingForm(guide)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800"
              >
                Book guide
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking form for selected guide */}
      {selectedGuide && (
        <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
                Book this guide
              </p>
              <p className="text-lg font-semibold text-slate-900 mt-1">
                {selectedGuide.name} • {selectedGuide.city}
              </p>
              <p className="text-xs text-slate-500">
                Personalized tour for your group. Share your preferences below.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedGuide(null)}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Close
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">
                Tour date
              </label>
              <input
                type="date"
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-slate-900"
                value={form.date}
                onChange={(e) => handleChange("date", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">
                Number of hours
              </label>
              <input
                type="number"
                min={2}
                max={8}
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-slate-900"
                value={form.hours}
                onChange={(e) => handleChange("hours", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">
                Travellers
              </label>
              <input
                type="number"
                min={1}
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-slate-900"
                value={form.travellers}
                onChange={(e) => handleChange("travellers", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">
                Contact phone
              </label>
              <input
                type="tel"
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-slate-900"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+91 98765 43210"
              />
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-600">
                Trip preferences (optional)
              </label>
              <div className="relative">
                <textarea
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 pr-9 text-sm outline-none focus:border-slate-900 min-h-[80px]"
                  value={form.notes}
                  onChange={(e) => handleChange("notes", e.target.value)}
                  placeholder="Eg: Street food + anime shops + avoid crowded shrines"
                />
                <MessageCircle className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
              <div className="text-xs text-slate-500">
                Estimated cost:{" "}
                <span className="font-semibold text-slate-900">
                  ₹{totalCost || "0"}
                </span>{" "}
                (approx.) — exact price may vary slightly based on timing and
                route.
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl px-6 py-2.5 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800"
              >
                Confirm &amp; Book Guide
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default LocalGuides;
