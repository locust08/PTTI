import { cn } from "@/lib/utils";

export function pillButtonClass(
  variant: "brand" | "outline" | "dark" | "light-outline" = "brand",
) {
  return cn(
    "inline-flex items-center justify-center gap-1.5 rounded-full border text-sm font-bold transition-colors",
    "h-12 px-6",
    variant === "brand" && "border-transparent bg-brand text-night hover:bg-brand/90",
    variant === "outline" &&
      "border-brand/20 bg-transparent text-night hover:bg-brand/10",
    variant === "dark" && "border-transparent bg-night text-white hover:bg-night/92",
    variant === "light-outline" &&
      "border-white/20 bg-transparent text-white hover:bg-white/10",
  );
}

export function smallPillButtonClass(
  variant: "brand" | "outline" | "dark" = "brand",
) {
  return cn(
    "inline-flex items-center justify-center gap-1.5 rounded-full border px-5 py-3 text-sm font-bold transition-colors",
    variant === "brand" && "border-transparent bg-brand text-night hover:bg-brand/90",
    variant === "outline" &&
      "border-brand/20 bg-transparent text-night hover:bg-brand/10",
    variant === "dark" && "border-transparent bg-night text-white hover:bg-night/92",
  );
}
