import { cn } from "@/lib/utils";
import type { ImpactLevel } from "@/types/tariff";

interface ImpactBadgeProps {
  level: ImpactLevel;
  className?: string;
}

const LABELS: Record<ImpactLevel, string> = {
  high: "High impact",
  medium: "Medium impact",
  low: "Low impact",
};

const STYLES: Record<ImpactLevel, string> = {
  high: "bg-impact-high-bg border-impact-high-border text-impact-high-fg",
  medium: "bg-impact-medium-bg border-impact-medium-border text-impact-medium-fg",
  low: "bg-impact-low-bg border-impact-low-border text-impact-low-fg",
};

const DOT_STYLES: Record<ImpactLevel, string> = {
  high: "bg-impact-high-fg",
  medium: "bg-impact-medium-fg",
  low: "bg-impact-low-fg",
};

export function ImpactBadge({ level, className }: ImpactBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        STYLES[level],
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", DOT_STYLES[level])} aria-hidden="true" />
      {LABELS[level]}
    </span>
  );
}