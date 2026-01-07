"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectItem } from "@/components/ui/select";
import {
  EQUIPMENT_LABELS,
  CATEGORY_LABELS,
  Equipment,
  Category,
} from "@/lib/constants";
import { TrainingEntry } from "@/lib/types";

interface EntryFormProps {
  coachId: string;
  onSubmit: (entry: Omit<TrainingEntry, "id" | "created_at" | "updated_at">) => Promise<void>;
  editingEntry?: TrainingEntry | null;
  onCancelEdit?: () => void;
}

export function EntryForm({
  coachId,
  onSubmit,
  editingEntry,
  onCancelEdit,
}: EntryFormProps) {
  const [date, setDate] = React.useState(
    editingEntry?.date || new Date().toISOString().split("T")[0]
  );
  const [hours, setHours] = React.useState(
    editingEntry?.hours.toString() || ""
  );
  const [equipment, setEquipment] = React.useState<Equipment | "">(
    editingEntry?.equipment || ""
  );
  const [category, setCategory] = React.useState<Category | "">(
    editingEntry?.category || ""
  );
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (editingEntry) {
      setDate(editingEntry.date);
      setHours(editingEntry.hours.toString());
      setEquipment(editingEntry.equipment);
      setCategory(editingEntry.category);
    }
  }, [editingEntry]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!equipment || !category || !hours || !date) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        coach_id: coachId,
        date,
        hours: parseFloat(hours),
        equipment,
        category,
      });
      if (!editingEntry) {
        setHours("");
        setEquipment("");
        setCategory("");
        setDate(new Date().toISOString().split("T")[0]);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isValid = equipment && category && hours && parseFloat(hours) > 0 && date;

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border bg-card p-5">
      <h3 className="font-semibold tracking-tight mb-4">
        {editingEntry ? "Edit Entry" : "Log Training Hours"}
      </h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="date" className="text-sm text-muted-foreground">
            Date
          </Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="hours" className="text-sm text-muted-foreground">
            Hours
          </Label>
          <Input
            id="hours"
            type="number"
            step="0.25"
            min="0.25"
            max="24"
            placeholder="1.5"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="mt-1.5"
          />
        </div>

        <div>
          <Label className="text-sm text-muted-foreground">Equipment</Label>
          <Select
            value={equipment}
            onValueChange={(val) => setEquipment(val as Equipment)}
            placeholder="Select equipment..."
            className="mt-1.5"
          >
            {(Object.keys(EQUIPMENT_LABELS) as Equipment[]).map((eq) => (
              <SelectItem key={eq} value={eq}>
                {EQUIPMENT_LABELS[eq]}
              </SelectItem>
            ))}
          </Select>
        </div>

        <div>
          <Label className="text-sm text-muted-foreground">Category</Label>
          <Select
            value={category}
            onValueChange={(val) => setCategory(val as Category)}
            placeholder="Select category..."
            className="mt-1.5"
          >
            {(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
              <SelectItem key={cat} value={cat}>
                {CATEGORY_LABELS[cat]}
              </SelectItem>
            ))}
          </Select>
        </div>
      </div>

      <div className="flex gap-2 mt-5">
        <Button type="submit" disabled={!isValid || isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : editingEntry
            ? "Update Entry"
            : "Log Hours"}
        </Button>
        {editingEntry && onCancelEdit && (
          <Button type="button" variant="outline" onClick={onCancelEdit}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
