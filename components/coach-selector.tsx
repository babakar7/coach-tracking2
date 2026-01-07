"use client";

import * as React from "react";
import { Select, SelectItem } from "@/components/ui/select";
import { Coach } from "@/lib/types";

interface CoachSelectorProps {
  coaches: Coach[];
  selectedCoachId: string | null;
  onSelect: (coachId: string) => void;
}

export function CoachSelector({
  coaches,
  selectedCoachId,
  onSelect,
}: CoachSelectorProps) {
  return (
    <div className="w-full max-w-xs">
      <label className="block text-sm font-medium text-muted-foreground mb-2">
        Select Instructor
      </label>
      <Select
        value={selectedCoachId || ""}
        onValueChange={onSelect}
        placeholder="Choose an instructor..."
      >
        {coaches.map((coach) => (
          <SelectItem key={coach.id} value={coach.id}>
            {coach.name}
          </SelectItem>
        ))}
      </Select>
    </div>
  );
}
