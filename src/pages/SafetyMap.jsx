import React from "react";

const SafetyMap = () => {
  return (
    <div className="max-w-6xl mx-auto py-8">
      <h2 className="text-3xl font-bold mb-4 text-slate-900">Safety Map</h2>
      <p className="text-slate-500 mb-4">
        Live safety heatmap of your destination.
      </p>

      <div className="h-[420px] bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
        <iframe
          title="Tokyo Map"
          width="100%"
          height="100%"
          src="https://maps.google.com/maps?q=Tokyo&t=m&z=11&ie=UTF8&iwloc=&output=embed"
        />
      </div>
    </div>
  );
};

export default SafetyMap;
