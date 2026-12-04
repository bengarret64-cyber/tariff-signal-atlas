import { cn } from "@/lib/utils";

interface TariffWireLogoProps {
  className?: string;
  size?: "sm" | "md";
}

export function TariffWireLogo({ className, size = "md" }: TariffWireLogoProps) {
  const iconSize = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const textSize = size === "sm" ? "text-lg" : "text-xl";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-lg bg-primary shadow-xs",
          iconSize,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none">
          {/* Subtle amber vertical bar motif */}
          <rect x="4" y="5" width="3" height="18" rx="1.5" fill="var(--amber-bright)" />
          {/* Editorial wire signal bars representing tariff dispatches */}
          <path
            d="M11 18.5L15.5 13L18.5 15.5L23.5 9.5"
            stroke="var(--amber-bright)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 9.5H23.5V13"
            stroke="var(--amber-bright)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="11"
            y1="22"
            x2="23.5"
            y2="22"
            stroke="var(--primary-foreground)"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={cn("font-serif font-semibold tracking-tight text-foreground", textSize)}>
        TariffWire
      </span>
    </span>
  );
}