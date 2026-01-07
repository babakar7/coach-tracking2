"use client";

import * as React from "react";
import { OverallProgress } from "@/components/overall-progress";
import { EquipmentProgressCard } from "@/components/equipment-progress-card";
import { EntryForm } from "@/components/entry-form";
import { EntriesList } from "@/components/entries-list";
import { Coach, TrainingEntry, TrainingStats } from "@/lib/types";
import { Equipment } from "@/lib/constants";
import {
  getEntriesByCoach,
  addEntry,
  updateEntry,
  deleteEntry,
  calculateStats,
} from "@/lib/supabase/queries";

interface CoachDashboardProps {
  coach: Coach;
}

export function CoachDashboard({ coach }: CoachDashboardProps) {
  const [entries, setEntries] = React.useState<TrainingEntry[]>([]);
  const [stats, setStats] = React.useState<TrainingStats>({
    reformer: { personal_practice: 0, observation: 0, total: 0 },
    mat: { personal_practice: 0, observation: 0, total: 0 },
    chair: { personal_practice: 0, observation: 0, total: 0 },
    grandTotal: 0,
  });
  const [editingEntry, setEditingEntry] = React.useState<TrainingEntry | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  const loadEntries = React.useCallback(async () => {
    try {
      const data = await getEntriesByCoach(coach.id);
      setEntries(data);
      setStats(calculateStats(data));
    } catch (error) {
      console.error("Failed to load entries:", error);
    } finally {
      setIsLoading(false);
    }
  }, [coach.id]);

  React.useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const handleAddEntry = async (
    entry: Omit<TrainingEntry, "id" | "created_at" | "updated_at">
  ) => {
    if (editingEntry) {
      await updateEntry(editingEntry.id, entry);
      setEditingEntry(null);
    } else {
      await addEntry(entry);
    }
    await loadEntries();
  };

  const handleDeleteEntry = async (entryId: string) => {
    await deleteEntry(entryId);
    await loadEntries();
  };

  const handleEdit = (entry: TrainingEntry) => {
    setEditingEntry(entry);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingEntry(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{coach.name}</h1>
        <p className="text-muted-foreground mt-1">Training Progress</p>
      </div>

      <OverallProgress stats={stats} />

      <div className="grid gap-4 sm:grid-cols-3">
        {(["reformer", "mat", "chair"] as Equipment[]).map((equipment) => (
          <EquipmentProgressCard
            key={equipment}
            equipment={equipment}
            stats={stats[equipment]}
          />
        ))}
      </div>

      <EntryForm
        coachId={coach.id}
        onSubmit={handleAddEntry}
        editingEntry={editingEntry}
        onCancelEdit={handleCancelEdit}
      />

      <EntriesList
        entries={entries}
        onEdit={handleEdit}
        onDelete={handleDeleteEntry}
      />
    </div>
  );
}
