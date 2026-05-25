/* ─────────────────────────────────────────────────────────────────────────
 * IMAGE PLACEHOLDER — TEMPLATE SWAP GUIDE
 * ─────────────────────────────────────────────────────────────────────────
 * Every image slot in this template renders an <ImagePlaceholder /> with an
 * `area` (slot id) and `hint` (what should go there). To replace one with a
 * real image, swap the component for an <img> tag at the same position:
 *
 *   FROM:
 *     <ImagePlaceholder fill area="HERO SLIDE 1" hint="..." dimensions="..." />
 *
 *   TO:
 *     <img src="/hero-1.jpg" alt="HVAC technician installing AC unit"
 *          className="absolute inset-0 w-full h-full object-cover" />
 *
 * Rules:
 *  • If the placeholder has `fill`, the <img> needs `absolute inset-0 w-full
 *    h-full object-cover`. Without `fill`, use `w-full h-full object-cover`.
 *  • If `rounded="full"`, add `rounded-full` to the <img>.
 *  • Drop replacement assets into /public/<folder>/ (hero, services, project,
 *    about, etc.).
 *  • Search the codebase for `<ImagePlaceholder` to find every swap point.
 * ───────────────────────────────────────────────────────────────────────── */

import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  /** Short label for the role/slot (e.g. "HERO BACKGROUND", "SERVICE PHOTO") */
  area?: string;
  /** Description of what image goes here (e.g. "HVAC technician installing AC unit") */
  hint: string;
  /** Optional dimension hint shown in the corner (e.g. "1920×1080", "4:3") */
  dimensions?: string;
  /** Visual variant — dark for hero/banner overlays, light for cards */
  variant?: "dark" | "light";
  /** Apply absolute inset-0 so the placeholder fills its positioned parent */
  fill?: boolean;
  /** Round the placeholder (for avatar-style slots) */
  rounded?: "none" | "lg" | "full";
  className?: string;
}

const STRIPES =
  "repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(127,127,127,0.10) 12px, rgba(127,127,127,0.10) 24px)";

export default function ImagePlaceholder({
  area,
  hint,
  dimensions,
  variant = "dark",
  fill = false,
  rounded = "none",
  className = "",
}: ImagePlaceholderProps) {
  const base = fill ? "absolute inset-0 w-full h-full" : "w-full h-full";
  const radius =
    rounded === "full" ? "rounded-full" : rounded === "lg" ? "rounded-lg" : "";

  const palette =
    variant === "dark"
      ? "bg-[#1a2638] text-white/85 border-white/30"
      : "bg-stone-200 text-slate-700 border-slate-400/60";

  return (
    <div
      role="img"
      aria-label={`Placeholder — ${hint}`}
      className={`${base} ${radius} ${palette} ${className} relative overflow-hidden flex flex-col items-center justify-center gap-2 p-4 text-center border-2 border-dashed`}
      style={{ backgroundImage: STRIPES }}
    >
      <ImageIcon className="w-7 h-7 opacity-60 shrink-0" />
      {area && (
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">
          {area}
        </span>
      )}
      <span className="font-mono text-xs leading-snug max-w-[42ch] opacity-95 px-2">
        {hint}
      </span>
      {dimensions && (
        <span className="absolute bottom-1.5 right-2 font-mono text-[9px] uppercase tracking-wider opacity-50">
          {dimensions}
        </span>
      )}
    </div>
  );
}
