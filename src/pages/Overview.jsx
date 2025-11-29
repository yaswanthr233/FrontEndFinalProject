import React, { useEffect, useState } from "react";
import {
  Plane,
  Bot,
  Users,
  Ticket,
  Sun,
  Map,
  Hotel,
  CalendarDays,
  CheckCircle,
  ArrowRight,
  CreditCard,
  ArrowLeft,
  User,
  Mail,
  Phone,
  Trash2,
  Edit2,
  Save,
  X,
  XCircle,
  QrCode,
  ShieldCheck,
  CloudRain,
  Download,
  RefreshCw,
  Wallet,
  BellRing,
} from "lucide-react";

// --- Mock Data ---
const hotels = [
  { id: 1, name: "Hotel Blossom", city: "Hyderabad", rating: 4.8, price: 85, image: "bg-blue-100" },
  { id: 2, name: "Urban Suites", city: "Delhi", rating: 4.7, price: 92, image: "bg-orange-100" },
  { id: 3, name: "Skyline Palace", city: "Mumbai", rating: 4.6, price: 110, image: "bg-purple-100" },
];

const flights = [
  { id: 101, airline: "IndiGo", code: "6E-554", from: "Hyderabad", to: "Tokyo", time: "10:00 AM", duration: "8h 15m", price: 450 },
  { id: 102, airline: "Air India", code: "AI-302", from: "Delhi", to: "London", time: "02:30 PM", duration: "9h 45m", price: 520 },
  { id: 103, airline: "Emirates", code: "EK-202", from: "Mumbai", to: "Dubai", time: "08:15 AM", duration: "3h 30m", price: 380 },
];

const initialBookings = [
  {
    id: "PNR-8902",
    type: "flight",
    title: "Singapore Airlines",
    code: "SQ-421",
    from: "New York",
    fromCode: "JFK",
    to: "Tokyo",
    toCode: "HND",
    date: "2025-06-10",
    time: "09:30 AM",
    gate: "B12",
    seat: "14A",
    status: "Confirmed",
    price: 750,
    taxes: 100,
    passenger: "Yaswanth Doe",
    duration: "14h 15m",
  },
  {
    id: "B-1002",
    type: "hotel",
    title: "Grand Hyatt",
    subtitle: "Singapore • 2 Nights",
    date: "2025-06-10",
    status: "Confirmed",
    price: 450,
    taxes: 50,
    passenger: "Rahul Reddy",
  },
];

const generatePNR = () => "PNR-" + Math.floor(1000 + Math.random() * 9000);

// --- COMPONENTS DEFINED OUTSIDE TO FIX INPUT BUG ---
const InputField = ({ label, icon: Icon, type = "text", value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{label}</label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
        <Icon size={16} />
      </div>
      <input
        type={type}
        className="w-full pl-10 pr-4 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  </div>
);

const Overview = ({ setActiveTab }) => {
  const [weather, setWeather] = useState(null);
  const [myBookings, setMyBookings] = useState(initialBookings);

  // --- View State ---
  const [viewingTicket, setViewingTicket] = useState(null);

  // Edit Booking State (Inline editing)
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  // Creation Flow States
  const [flightFlow, setFlightFlow] = useState({ step: "list", data: null, passenger: {} });
  const [hotelFlow, setHotelFlow] = useState({ step: "list", data: null, guest: {} });
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          "https://api.openweathermap.org/data/2.5/weather?q=Hyderabad&appid=439d4b804bc8187953eb36d2a8c26a02"
        );
        const data = await res.json();
        if (!data.main) throw new Error("Invalid");
        setWeather({ ...data, source: "live" });
      } catch (err) {
        setWeather({ main: { temp: 303.15 }, weather: [{ description: "clear sky" }], source: "fallback" });
      }
    };
    fetchWeather();
  }, []);

  // --- BOOKING ACTIONS ---

  const handleCancelBooking = (id) => {
    const updated = myBookings.map((b) => (b.id === id ? { ...b, status: "Cancelled" } : b));
    setMyBookings(updated);
    if (viewingTicket && viewingTicket.id === id) {
      setViewingTicket({ ...viewingTicket, status: "Cancelled" });
    }
  };

  const startEditing = (booking) => {
    setEditingId(booking.id);
    setEditForm({ ...booking });
  };

  const saveEditing = () => {
    const updated = myBookings.map((b) =>
      b.id === editingId ? { ...b, date: editForm.date, passenger: editForm.passenger } : b
    );
    setMyBookings(updated);
    if (viewingTicket && viewingTicket.id === editingId) {
      setViewingTicket({ ...viewingTicket, date: editForm.date, passenger: editForm.passenger });
    }
    setEditingId(null);
  };

  // --- CREATION HANDLERS ---
  const startFlightFlow = (flight) => {
    setFlightFlow({ step: "details", data: flight, passenger: {} });
    setFormData({ name: "", email: "", phone: "" });
  };

  const startHotelFlow = (hotel) => {
    setHotelFlow({ step: "details", data: hotel, guest: {} });
    setFormData({ name: "", email: "", phone: "" });
  };

  const submitDetails = (type) => {
    if (!formData.name || !formData.email) {
      alert("Please fill in all details");
      return;
    }
    if (type === "flight") {
      setFlightFlow((prev) => ({ ...prev, step: "review", passenger: formData }));
    } else {
      setHotelFlow((prev) => ({ ...prev, step: "review", guest: formData }));
    }
  };

  const confirmFlight = () => {
    const pnr = generatePNR();
    const newBooking = {
      id: pnr,
      type: "flight",
      title: flightFlow.data.airline,
      code: flightFlow.data.code,
      from: flightFlow.data.from,
      fromCode: flightFlow.data.from.substring(0, 3).toUpperCase(),
      to: flightFlow.data.to,
      toCode: flightFlow.data.to.substring(0, 3).toUpperCase(),
      date: "2025-06-15",
      time: flightFlow.data.time,
      duration: flightFlow.data.duration,
      gate: "D4",
      seat: "12A",
      passenger: flightFlow.passenger.name,
      status: "Confirmed",
      price: flightFlow.data.price,
      taxes: 50,
    };
    setMyBookings([newBooking, ...myBookings]);
    setFlightFlow((prev) => ({ ...prev, step: "ticket", data: { ...prev.data, pnr } }));
  };

  const confirmHotel = () => {
    const bookingId = generatePNR();
    const newBooking = {
      id: bookingId,
      type: "hotel",
      title: hotelFlow.data.name,
      subtitle: `${hotelFlow.data.city}`,
      date: "2025-06-10",
      passenger: hotelFlow.guest.name,
      status: "Confirmed",
      price: hotelFlow.data.price * 3,
      taxes: 45,
    };
    setMyBookings([newBooking, ...myBookings]);
    setHotelFlow((prev) => ({ ...prev, step: "ticket", data: { ...prev.data, bookingId } }));
  };

  const cancelFlow = (type) => {
    if (type === "flight") setFlightFlow({ step: "list", data: null, passenger: {} });
    if (type === "hotel") setHotelFlow({ step: "list", data: null, guest: {} });
  };

  // ------------------------------------------------------------------
  //  RENDER: DETAILED TICKET VIEW
  // ------------------------------------------------------------------
  if (viewingTicket) {
    const isFlight = viewingTicket.type === 'flight';
    const totalCost = (viewingTicket.price || 0) + (viewingTicket.taxes || 0);

    return (
      <div className="max-w-6xl mx-auto space-y-6 pb-12 pt-4">
        {/* Navigation & Header Actions */}
        <div className="flex justify-between items-center">
          <button onClick={() => setViewingTicket(null)} className="flex items-center text-slate-500 hover:text-slate-900 font-semibold">
            <ArrowLeft className="mr-2" size={20}/> Back to Overview
          </button>
          
          <div className="flex gap-3">
             {viewingTicket.status !== 'Cancelled' && (
                <button 
                  onClick={() => { setEditingId(viewingTicket.id); setEditForm({...viewingTicket}); }}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 text-sm"
                >
                  Edit Booking
                </button>
             )}
             <button 
               onClick={() => handleCancelBooking(viewingTicket.id)}
               className={`px-4 py-2 border font-bold rounded-xl text-sm ${viewingTicket.status === 'Cancelled' ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-red-50 border-red-100 text-red-600 hover:bg-red-100'}`}
             >
               {viewingTicket.status === 'Cancelled' ? 'Cancelled' : 'Cancel Ticket'}
             </button>
          </div>
        </div>

        {/* Inline Edit Mode (If Active) */}
        {editingId === viewingTicket.id && (
             <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200 flex items-center gap-4 animate-in slide-in-from-top-2">
                <span className="font-bold text-yellow-800 text-sm uppercase">Quick Edit:</span>
                <input 
                  type="text" 
                  value={editForm.passenger} 
                  onChange={(e) => setEditForm({...editForm, passenger: e.target.value})}
                  className="px-3 py-1 rounded border text-sm"
                  placeholder="Passenger Name"
                />
                 <input 
                  type="date" 
                  value={editForm.date} 
                  onChange={(e) => setEditForm({...editForm, date: e.target.value})}
                  className="px-3 py-1 rounded border text-sm"
                />
                <button onClick={saveEditing} className="px-3 py-1 bg-yellow-600 text-white rounded text-sm font-bold">Save</button>
                <button onClick={() => setEditingId(null)} className="text-yellow-700 underline text-sm">Cancel</button>
             </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* LEFT COLUMN: TICKET CARD */}
           <div className="lg:col-span-2 space-y-6">
              
              <div className="flex items-center justify-between">
                 <h2 className="text-xl font-bold text-slate-400">Booking ID: <span className="text-slate-900">{viewingTicket.id}</span></h2>
              </div>

              {/* TICKET CONTAINER */}
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white">
                 
                 {/* Status Bar */}
                 <div className="bg-slate-900 px-6 py-3 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-white text-sm font-medium">
                       <div className={`w-2 h-2 rounded-full ${viewingTicket.status === 'Confirmed' ? 'bg-green-400' : 'bg-red-500'}`}></div>
                       {viewingTicket.status === 'Confirmed' ? `On Time • Arriving ${viewingTicket.time || '12:00 PM'}` : 'Booking Cancelled'}
                    </div>
                    <button className="text-xs text-slate-400 hover:text-white flex items-center gap-1">
                       <RefreshCw size={12}/> Refresh Status
                    </button>
                 </div>

                 {/* Main Graphic Area */}
                 <div className={`p-8 text-white ${isFlight ? 'bg-teal-600' : 'bg-blue-600'}`}>
                    <div className="flex justify-between items-start mb-8">
                       <div className="flex items-center gap-3">
                          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                             {isFlight ? <Plane size={24} /> : <Hotel size={24} />}
                          </div>
                          <div>
                             <h3 className="text-xl font-bold">{viewingTicket.title}</h3>
                             <p className="text-sm opacity-80">{isFlight ? `Economy • ${viewingTicket.code}` : viewingTicket.subtitle}</p>
                          </div>
                       </div>
                       <div className="px-3 py-1 bg-white/20 rounded text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                          {viewingTicket.status}
                       </div>
                    </div>

                    {/* Route / Location */}
                    <div className="flex justify-between items-center">
                       <div>
                          <p className="text-4xl font-bold">{viewingTicket.fromCode || 'HYD'}</p>
                          <p className="opacity-80 text-sm mt-1">{viewingTicket.from || viewingTicket.city || 'Hyderabad'}</p>
                       </div>
                       
                       {isFlight && (
                          <div className="flex-1 px-8 text-center">
                             <Plane className="mx-auto mb-2 opacity-50" size={24}/>
                             <div className="h-[1px] bg-white/30 w-full relative"></div>
                             <p className="text-xs mt-2 opacity-70">{viewingTicket.duration || 'Duration --'}</p>
                          </div>
                       )}

                       <div className="text-right">
                          <p className="text-4xl font-bold">{viewingTicket.toCode || '---'}</p>
                          <p className="opacity-80 text-sm mt-1">{viewingTicket.to || 'Destination'}</p>
                       </div>
                    </div>
                 </div>

                 {/* Details Grid */}
                 <div className="p-6 bg-white">
                    <div className="grid grid-cols-4 gap-4 text-center">
                       <div className="space-y-1">
                          <p className="text-xs text-slate-400 uppercase font-bold">Date</p>
                          <p className="font-bold text-slate-900">{viewingTicket.date}</p>
                       </div>
                       <div className="space-y-1">
                          <p className="text-xs text-slate-400 uppercase font-bold">Time</p>
                          <p className="font-bold text-slate-900">{viewingTicket.time || '12:00 PM'}</p>
                       </div>
                       <div className="space-y-1">
                          <p className="text-xs text-slate-400 uppercase font-bold">Gate</p>
                          <p className="font-bold text-slate-900">{viewingTicket.gate || '-'}</p>
                       </div>
                       <div className="space-y-1">
                          <p className="text-xs text-slate-400 uppercase font-bold">Seat</p>
                          <p className="font-bold text-slate-900">{viewingTicket.seat || '-'}</p>
                       </div>
                    </div>
                 </div>

                 {/* Passenger & QR */}
                 <div className="p-6 border-t border-dashed border-slate-200 flex justify-between items-center bg-white relative">
                    {/* Decorative notches */}
                    <div className="absolute -left-3 top-[-12px] w-6 h-6 bg-slate-50 rounded-full"></div>
                    <div className="absolute -right-3 top-[-12px] w-6 h-6 bg-slate-50 rounded-full"></div>

                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-lg">
                          {viewingTicket.passenger.charAt(0)}
                       </div>
                       <div>
                          <p className="text-xs text-slate-400 uppercase font-bold">Passenger</p>
                          <p className="font-bold text-lg text-slate-900">{viewingTicket.passenger}</p>
                       </div>
                    </div>
                    <div>
                       <QrCode size={48} className="text-slate-800" />
                    </div>
                 </div>
              </div>
           </div>

           {/* RIGHT COLUMN: SIDEBAR */}
           <div className="space-y-6">
              
              {/* Payment Details */}
              <div className="bg-white p-6 rounded-2xl border shadow-sm">
                 <h3 className="font-bold text-slate-900 mb-4">Payment Details</h3>
                 <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-slate-500">
                       <span>Base Fare</span>
                       <span>${viewingTicket.price}.00</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                       <span>Taxes & Fees</span>
                       <span>${viewingTicket.taxes || 0}.00</span>
                    </div>
                    <div className="pt-3 border-t flex justify-between font-bold text-lg text-slate-900">
                       <span>Total</span>
                       <span className={isFlight ? 'text-teal-600' : 'text-blue-600'}>${totalCost}.00</span>
                    </div>
                 </div>
                 <button className="w-full mt-6 py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-2">
                    <Download size={16}/> Download Invoice
                 </button>
              </div>

              {/* Safety Check */}
              <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4">
                 <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                    <ShieldCheck size={24} />
                 </div>
                 <div>
                    <h4 className="font-bold text-slate-900">Safety Check</h4>
                    <p className="text-xs text-slate-500">View safety score for {viewingTicket.to || 'Destination'}</p>
                 </div>
              </div>

              {/* Weather Alerts */}
              <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4">
                 <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <CloudRain size={24} />
                 </div>
                 <div>
                    <h4 className="font-bold text-slate-900">Weather Alerts</h4>
                    <p className="text-xs text-slate-500">Check for disruptions</p>
                 </div>
              </div>

           </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  //  RENDER: MAIN DASHBOARD VIEW
  // ------------------------------------------------------------------
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12 pt-4 px-4">
      {/* --- TITLE SECTION --- */}
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600 tracking-tight animate-pulse">
          Suggesting tourism places with home stay ideas and near by places
        </h1>
        <p className="text-slate-500 mt-3 text-lg">
          Now you can plan your perfect trip with the power of AI.
        </p>
      </div>

      {/* --- BANNER SECTION --- */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-500 to-emerald-500 p-8 md:p-12 text-white shadow-lg">
        <div className="relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-xs font-semibold tracking-wider mb-4">
            READY FOR ADVENTURE
          </span>
          <h2 className="text-4xl font-bold mb-4">Hi there!</h2>
          <p className="text-lg opacity-90 mb-6 max-w-xl">
            Ready for your next adventure? Check the latest updates and start planning your journey below.
          </p>
          <button
            onClick={() => setActiveTab("Trips")}
            className="bg-white text-teal-700 font-bold py-3 px-6 rounded-xl hover:bg-teal-50 transition flex items-center gap-2"
          >
            <Bot size={20} /> Plan New Trip
          </button>
        </div>
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-60 h-60 bg-teal-600/20 rounded-full blur-2xl"></div>
      </div>

      {/* --- TOOLS SECTION --- */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { icon: <CalendarDays className="text-teal-600" />, title: "Crowd Intel", onClick: () => setActiveTab("Crowd Calendar"), bg: "bg-teal-50" },
          { icon: <Bot className="text-indigo-600" />, title: "AI Planner", onClick: () => setActiveTab("Trips"), bg: "bg-indigo-50" },
          { icon: <Users className="text-amber-600" />, title: "Local Guides", onClick: () => setActiveTab("Local Guides"), bg: "bg-amber-50" },
          { icon: <Wallet className="text-green-600" />, title: "Budget", onClick: () => setActiveTab("Budget"), bg: "bg-green-50" },
          { icon: <BellRing className="text-blue-600" />, title: "Alerts", onClick: () => setActiveTab("Weather Alerts"), bg: "bg-blue-50" },
        ].map((tool, index) => (
          <button
            key={index}
            onClick={tool.onClick}
            className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-center group"
          >
            <div className={`p-4 rounded-full ${tool.bg} mb-3 group-hover:scale-110 transition-transform`}>
              {tool.icon}
            </div>
            <h3 className="font-bold text-slate-800">{tool.title}</h3>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: Booking Tools */}
        <div className="lg:col-span-2 space-y-8">
          {/* FLIGHTS */}
          <div className="p-6 bg-white rounded-2xl border shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Plane className="text-indigo-600" size={20} />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Flight Booking</h3>
            </div>

            {flightFlow.step === "list" && (
              <div className="grid grid-cols-1 gap-4">
                {flights.map((flight) => (
                  <div
                    key={flight.id}
                    className="border p-4 rounded-xl hover:bg-slate-50 transition flex justify-between items-center group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs">
                        {flight.code.split("-")[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{flight.from}</span>
                          <ArrowRight size={14} className="text-slate-400" />
                          <span className="font-bold text-slate-900">{flight.to}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                          {flight.airline} • {flight.time}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-indigo-600 text-lg">${flight.price}</p>
                      <button
                        onClick={() => startFlightFlow(flight)}
                        className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {flightFlow.step === "details" && (
              <div className="animate-in slide-in-from-right-4 fade-in">
                <button
                  onClick={() => cancelFlow("flight")}
                  className="flex items-center text-sm text-slate-500 mb-4 hover:text-slate-800"
                >
                  <ArrowLeft size={16} className="mr-1" /> Back
                </button>
                <h4 className="font-bold text-lg mb-4">Passenger Details</h4>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 max-w-md">
                  <InputField
                    label="Full Name"
                    icon={User}
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <InputField
                    label="Email Address"
                    icon={Mail}
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <InputField
                    label="Phone Number"
                    icon={Phone}
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  <button
                    onClick={() => submitDetails("flight")}
                    className="w-full mt-2 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700"
                  >
                    Continue to Review
                  </button>
                </div>
              </div>
            )}

            {flightFlow.step === "review" && (
              <div className="animate-in slide-in-from-right-4 fade-in">
                <button
                  onClick={() => setFlightFlow((prev) => ({ ...prev, step: "details" }))}
                  className="flex items-center text-sm text-slate-500 mb-4"
                >
                  <ArrowLeft size={16} className="mr-1" /> Edit Details
                </button>
                <div className="bg-slate-50 p-5 rounded-xl border mb-4">
                  <h4 className="font-bold text-slate-900 mb-2">Review Booking</h4>
                  <p className="text-sm text-slate-600">
                    Passenger: <span className="font-semibold">{flightFlow.passenger.name}</span>
                  </p>
                  <p className="text-sm text-slate-600">
                    Route: {flightFlow.data.from} to {flightFlow.data.to}
                  </p>
                  <p className="text-sm text-slate-600">
                    Total: <span className="font-bold text-green-600">${flightFlow.data.price + 50}</span>
                  </p>
                </div>
                <button
                  onClick={confirmFlight}
                  className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 flex items-center gap-2"
                >
                  <CreditCard size={18} /> Pay & Confirm
                </button>
              </div>
            )}

            {flightFlow.step === "ticket" && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center animate-in zoom-in-95">
                <CheckCircle className="mx-auto text-green-600 mb-2" size={48} />
                <h3 className="text-xl font-bold text-green-800">Flight Booked!</h3>
                <p className="text-green-700">Ticket added to 'My Bookings'.</p>
                <button
                  onClick={() => cancelFlow("flight")}
                  className="mt-4 text-sm font-semibold text-indigo-600 hover:underline"
                >
                  Book Another
                </button>
              </div>
            )}
          </div>

          {/* HOTELS */}
          <div className="p-6 bg-white rounded-2xl border shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Hotel className="text-blue-600" size={20} />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Hotel Booking</h3>
            </div>

            {hotelFlow.step === "list" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {hotels.map((hotel) => (
                  <div key={hotel.id} className="border rounded-xl p-4 hover:shadow-lg transition">
                    <h4 className="font-bold text-slate-900">{hotel.name}</h4>
                    <p className="text-xs text-slate-500">{hotel.city}</p>
                    <p className="mt-2 font-bold text-blue-600">
                      ${hotel.price}
                      <span className="text-slate-400 text-xs font-normal">/night</span>
                    </p>
                    <button
                      onClick={() => startHotelFlow(hotel)}
                      className="mt-3 w-full py-2 bg-blue-50 text-blue-600 font-semibold rounded-lg hover:bg-blue-100 text-sm"
                    >
                      Select
                    </button>
                  </div>
                ))}
              </div>
            )}

            {hotelFlow.step === "details" && (
              <div className="animate-in slide-in-from-right-4 fade-in">
                <button
                  onClick={() => cancelFlow("hotel")}
                  className="flex items-center text-sm text-slate-500 mb-4 hover:text-slate-800"
                >
                  <ArrowLeft size={16} className="mr-1" /> Back
                </button>
                <h4 className="font-bold text-lg mb-4">Guest Details</h4>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 max-w-md">
                  <InputField
                    label="Guest Name"
                    icon={User}
                    placeholder="e.g. Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <InputField
                    label="Email"
                    icon={Mail}
                    type="email"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <InputField
                    label="Phone"
                    icon={Phone}
                    type="tel"
                    placeholder="+91..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  <button
                    onClick={() => submitDetails("hotel")}
                    className="w-full mt-2 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700"
                  >
                    Review
                  </button>
                </div>
              </div>
            )}

            {hotelFlow.step === "review" && (
              <div className="animate-in slide-in-from-right-4 fade-in">
                <button
                  onClick={() => setHotelFlow((prev) => ({ ...prev, step: "details" }))}
                  className="flex items-center text-sm text-slate-500 mb-4"
                >
                  <ArrowLeft size={16} className="mr-1" /> Edit Details
                </button>
                <div className="bg-slate-50 p-5 rounded-xl border mb-4">
                  <h4 className="font-bold text-slate-900 mb-2">Summary</h4>
                  <p className="text-sm text-slate-600">Guest: {hotelFlow.guest.name}</p>
                  <p className="text-sm text-slate-600">Hotel: {hotelFlow.data.name}</p>
                  <div className="mt-2 pt-2 border-t font-bold">Total: ${hotelFlow.data.price * 3}</div>
                </div>
                <button
                  onClick={confirmHotel}
                  className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 flex items-center gap-2"
                >
                  <CreditCard size={18} /> Confirm
                </button>
              </div>
            )}

            {hotelFlow.step === "ticket" && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center animate-in zoom-in-95">
                <CheckCircle className="mx-auto text-green-600 mb-2" size={48} />
                <h3 className="text-xl font-bold text-green-800">Hotel Confirmed!</h3>
                <button
                  onClick={() => cancelFlow("hotel")}
                  className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
                >
                  Return
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: My Bookings List (Clickable) */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Ticket size={20} className="text-teal-600" /> My Bookings
            </h3>
            <div className="space-y-3">
              {myBookings.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-4">No active bookings.</p>
              ) : (
                myBookings.map((booking) => (
                  <div
                    key={booking.id}
                    onClick={() => setViewingTicket(booking)}
                    className={`p-4 rounded-xl border transition animate-in slide-in-from-top-2 cursor-pointer ${
                      booking.status === "Cancelled"
                        ? "bg-slate-50 border-slate-200 opacity-75"
                        : "bg-white border-slate-200 hover:shadow-md hover:border-indigo-200"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`p-2 rounded-lg mt-1 ${
                          booking.type === "flight"
                            ? "bg-indigo-100 text-indigo-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {booking.type === "flight" ? <Plane size={16} /> : <Hotel size={16} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4
                            className={`font-bold text-sm ${
                              booking.status === "Cancelled" ? "text-slate-500 line-through" : "text-slate-900"
                            }`}
                          >
                            {booking.title}
                          </h4>
                          <ArrowRight size={14} className="text-slate-300" />
                        </div>

                        <p className="text-xs text-slate-500">{booking.subtitle || booking.code}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 border border-slate-200 flex items-center gap-1">
                            <CalendarDays size={10} /> {booking.date}
                          </span>
                          {booking.status === "Cancelled" && (
                            <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-bold">
                              Cancelled
                            </span>
                          )}
                          {booking.status === "Confirmed" && (
                            <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold">
                              Confirmed
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="p-5 bg-white border rounded-2xl shadow-sm">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-2">
              <Sun className="text-amber-500" size={20} /> Weather
            </h3>
            {weather ? (
              <div>
                <p className="text-3xl font-bold text-slate-900">
                  {(weather.main.temp - 273.15).toFixed(1)}°C
                </p>
                <p className="text-sm text-slate-500 capitalize">{weather.weather[0].description}</p>
              </div>
            ) : (
              <p className="text-xs">Loading...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;