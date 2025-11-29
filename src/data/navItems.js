// src/data/navItems.js
import {
  Home,
  Map,
  Users,
  ShieldCheck,
  CloudRain,
  Plane,
} from "lucide-react";

export const navItems = [
  {
    name: "Overview",
    icon: Home,
  },
  {
    name: "Trips",
    icon: Plane,
  },
  {
    name: "Crowd Calendar",
    icon: Map,
  },
  {
    name: "Safety Map",
    icon: ShieldCheck,
  },
  {
    name: "Local Guides",
    icon: Users,
  },
  {
    name: "Weather Alerts",
    icon: CloudRain,
  },

  // ❌ Budget removed completely
];
