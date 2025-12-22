export const NOTE_GRADIENTS = [
  "from-orange-400 via-green-400 to-red-500",
  "from-lime-400 via-indigo-600 to-rose-500",
  "from-teal-400 via-orange-500 to-purple-600",
  "from-red-500 via-blue-500 to-yellow-400",
  "from-cyan-400 via-rose-500 to-amber-500",
  "from-violet-500 via-lime-400 to-orange-500",
  "from-emerald-400 via-pink-500 to-indigo-600",
  "from-amber-400 via-blue-600 to-rose-500",
];

export function getNoteGradient(index: number): string {
  const gradientIndex = index % NOTE_GRADIENTS.length;
  return NOTE_GRADIENTS[gradientIndex];
}
