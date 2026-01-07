"use client";

import { ProgressBar } from "@/components/ui/progress-bar";
import {
  TRAINING_TARGETS,
  EQUIPMENT_LABELS,
  CATEGORY_LABELS,
  Equipment,
  Category,
} from "@/lib/constants";

interface EquipmentProgressCardProps {
  equipment: Equipment;
  stats: {
    personal_practice: number;
    observation: number;
    total: number;
  };
}

export function EquipmentProgressCard({
  equipment,
  stats,
}: EquipmentProgressCardProps) {
  const targets = TRAINING_TARGETS[equipment];
  const isEquipmentComplete = stats.total >= targets.total;

  return (
    <div className="rounded-lg border bg-card p-5">
      <div className="flex items-baseline justify-between mb-4">
        <h3 className="font-semibold tracking-tight">
          {EQUIPMENT_LABELS[equipment]}
        </h3>
        <div className="flex items-baseline gap-1 text-sm">
          <span className="font-medium tabular-nums">
            {stats.total.toFixed(1)}
          </span>
          <span className="text-muted-foreground">
            / {targets.total} hrs
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {(["personal_practice", "observation"] as Category[]).map((category) => {
          const value = stats[category];
          const target = targets[category];

          return (
            <div key={category}>
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-sm text-muted-foreground">
                  {CATEGORY_LABELS[category]}
                </span>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {value.toFixed(1)} / {target} hrs
                </span>
              </div>
              <ProgressBar
                value={value}
                max={target}
                size="sm"
                showPercentage={false}
              />
            </div>
          );
        })}
      </div>

      {isEquipmentComplete && (
        <div className="mt-4 pt-3 border-t">
          <span className="text-xs font-medium text-[hsl(var(--progress-complete))]">
            Complete
          </span>
        </div>
      )}
    </div>
  );
}
