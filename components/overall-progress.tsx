"use client";

import { ProgressBar } from "@/components/ui/progress-bar";
import { GRAND_TOTAL_TARGET } from "@/lib/constants";
import { TrainingStats } from "@/lib/types";

interface OverallProgressProps {
  stats: TrainingStats;
}

export function OverallProgress({ stats }: OverallProgressProps) {
  const percentage = Math.round((stats.grandTotal / GRAND_TOTAL_TARGET) * 100);
  const isComplete = stats.grandTotal >= GRAND_TOTAL_TARGET;

  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-lg font-semibold tracking-tight">
          Overall Progress
        </h2>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-semibold tabular-nums">
            {stats.grandTotal.toFixed(1)}
          </span>
          <span className="text-muted-foreground">
            / {GRAND_TOTAL_TARGET} hrs
          </span>
        </div>
      </div>
      <ProgressBar value={stats.grandTotal} max={GRAND_TOTAL_TARGET} />
      {isComplete && (
        <p className="mt-3 text-sm text-[hsl(var(--progress-complete))] font-medium">
          Certification requirements complete!
        </p>
      )}
    </div>
  );
}
