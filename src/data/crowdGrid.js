export const crowdGrid = [
  [1, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 2, 1, 1, 1],
  [0, 0, 0, 0, 1, 0, 0],
];

export function crowdLevelColor(v) {
  if (v === 0) return "bg-emerald-100";
  if (v === 1) return "bg-amber-200";
  return "bg-red-300";
}
