import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatScore(score: number | undefined | null): number {
  if (score == null) return 0;
  const num = Number(score);
  if (isNaN(num)) return 0;
  if (num <= 1 && num > 0) return Math.round(num * 100);
  if (num <= 10 && num > 0) return Math.round(num * 10);
  return Math.round(num);
}
