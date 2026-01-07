"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  showPercentage?: boolean;
  size?: "sm" | "md";
}

export function ProgressBar({
  value,
  max,
  className,
  showPercentage = true,
  size = "md",
}: ProgressBarProps) {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const isComplete = value >= max;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "relative flex-1 overflow-hidden rounded-full bg-[hsl(var(--progress-bg))]",
          size === "sm" ? "h-1.5" : "h-2"
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            isComplete
              ? "bg-[hsl(var(--progress-complete))]"
              : "bg-[hsl(var(--progress-fill))]"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showPercentage && (
        <span
          className={cn(
            "tabular-nums text-muted-foreground",
            size === "sm" ? "text-xs min-w-[36px]" : "text-sm min-w-[40px]",
            isComplete && "text-[hsl(var(--progress-complete))] font-medium"
          )}
        >
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
}
