import React from "react";
import { Star } from "lucide-react";

const GuideCard = ({ guide, onBook }) => (
  <div className="bg-white rounded-3xl border border-slate-100 p-5 flex flex-col gap-4 shadow-sm hover:shadow-md transition-all">
    
    <div className="flex items-center gap-3">
      <img
        src={guide.image}
        alt={guide.name}
        className="w-12 h-12 rounded-2xl bg-slate-100"
      />
      <div>
        <p className="font-bold text-slate-900 text-lg">{guide.name}</p>
        <p className="text-sm text-slate-500">{guide.location}</p>
        <p className="flex items-center gap-1 text-xs text-amber-600 font-semibold">
          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
          {guide.rating} ({guide.reviews} reviews)
        </p>
      </div>
    </div>

    <div className="flex flex-wrap gap-2 my-1">
      {guide.tags.map((tag, i) => (
        <span
          key={i}
          className="text-[10px] bg-slate-100 px-2 py-1 rounded-full font-semibold text-slate-600"
        >
          {tag}
        </span>
      ))}
    </div>

    <p className="text-xs text-slate-600 leading-relaxed">{guide.bio}</p>

    <p className="text-xs text-slate-500 mt-auto">
      Speaks <span className="font-semibold">{guide.languages.join(", ")}</span>
    </p>

    <div className="flex items-center justify-between">
      <p className="font-bold text-slate-900">${guide.price}/hr</p>
      <button
        onClick={() => onBook(guide)}
        className="px-5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
      >
        Book Now
      </button>
    </div>
  </div>
);

export default GuideCard;
