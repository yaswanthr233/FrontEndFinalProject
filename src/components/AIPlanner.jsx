import React from "react";
import { Bot, Sparkles } from "lucide-react";
import Label from "./Label";
import useTypingEffect from "../hooks/useTypingEffect";

const AIPlanner = ({
  form,
  onChange,
  onSubmit,
  status,
  resultHtml,
  loading,
}) => {

  // Convert HTML to plain text for typing animation
  const cleanText = resultHtml?.replace(/<br\s*\/?>/gi, "\n") || "";
  const typed = useTypingEffect(cleanText, 15); // speed = 15ms per char

  return (
    <section className="mt-2 bg-white p-6 md:p-8 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs font-bold text-teal-600 uppercase tracking-[0.18em] flex items-center gap-1">
            <Bot className="w-3 h-3" /> AI Trip Planner
          </p>
          <h3 className="text-xl font-bold text-slate-900 mt-1">
            Let AI plan your perfect trip
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Your preferences will generate a personalized itinerary.
          </p>
        </div>
      </div>

      <form className="space-y-6" onSubmit={onSubmit}>
        {/* Destination */}
        <div>
          <Label>Destination</Label>
          <input
            value={form.destination}
            onChange={(e) => onChange("destination", e.target.value)}
            placeholder="City / Country"
            required
            className="w-full px-4 py-3.5 bg-slate-50 rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-teal-100"
          />
        </div>

        {/* Travellers / Type / Budget */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label>Travellers</Label>
            <input
              type="number"
              min={1}
              value={form.travellers}
              onChange={(e) => onChange("travellers", Number(e.target.value))}
              required
              className="w-full px-4 py-3.5 bg-slate-50 rounded-2xl text-sm font-semibold outline-none"
            />
          </div>

          <div>
            <Label>Trip Type</Label>
            <select
              value={form.tripType}
              onChange={(e) => onChange("tripType", e.target.value)}
              className="w-full px-4 py-3.5 bg-slate-50 rounded-2xl text-sm font-semibold"
            >
              <option>Solo</option>
              <option>Couple</option>
              <option>Family</option>
              <option>Friends</option>
              <option>Business</option>
            </select>
          </div>

          <div>
            <Label>Budget (per person)</Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <input
                type="number"
                value={form.budget}
                onChange={(e) => onChange("budget", Number(e.target.value))}
                className="w-full pl-7 pr-4 py-3.5 bg-slate-50 rounded-2xl text-sm font-semibold outline-none"
              />
            </div>
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Start Date</Label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => onChange("startDate", e.target.value)}
              className="w-full p-3.5 bg-slate-50 rounded-2xl"
              required
            />
          </div>

          <div>
            <Label>End Date</Label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => onChange("endDate", e.target.value)}
              className="w-full p-3.5 bg-slate-50 rounded-2xl"
              required
            />
          </div>
        </div>

        {/* Risk + Interests */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Risk Preference</Label>
            <select
              value={form.riskPreference}
              onChange={(e) => onChange("riskPreference", e.target.value)}
              className="w-full p-3.5 bg-slate-50 rounded-2xl"
            >
              <option>Balanced safety and experience</option>
              <option>Maximum safety</option>
              <option>Adventurous / offbeat</option>
            </select>
          </div>

          <div>
            <Label>Interests</Label>
            <input
              type="text"
              value={form.interests}
              onChange={(e) => onChange("interests", e.target.value)}
              placeholder="Nightlife, food, anime spots..."
              className="w-full p-3.5 bg-slate-50 rounded-2xl"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-col md:flex-row items-center gap-4 mt-4">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-teal-500 text-white text-sm font-bold shadow-lg hover:bg-teal-600 disabled:opacity-70"
          >
            {loading ? (
              <div className="flex gap-1 items-center">
                <div className="w-2 h-2 bg-white/80 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-white/80 rounded-full animate-bounce [animation-delay:0.15s]"></div>
                <div className="w-2 h-2 bg-white/80 rounded-full animate-bounce [animation-delay:0.3s]"></div>
              </div>
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            Generate trip plan
          </button>

          <p className="text-xs text-slate-400">Your data is securely sent to AI via n8n.</p>
        </div>

        {status && (
          <div className="mt-2 text-xs font-medium text-slate-600">{status}</div>
        )}

        {/* Animated AI result */}
        {typed && (
          <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-teal-500" />
              <span className="text-xs font-bold uppercase text-slate-500">
                AI Trip Plan
              </span>
            </div>

            <div
              className="text-xs md:text-sm text-slate-700 leading-relaxed whitespace-pre-line transition-opacity duration-300"
            >
              {typed}
            </div>
          </div>
        )}
      </form>
    </section>
  );
};

export default AIPlanner;