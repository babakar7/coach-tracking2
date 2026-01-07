"use client";

import * as React from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EQUIPMENT_LABELS, CATEGORY_LABELS } from "@/lib/constants";
import { TrainingEntry } from "@/lib/types";

interface EntriesListProps {
  entries: TrainingEntry[];
  onEdit: (entry: TrainingEntry) => void;
  onDelete: (entryId: string) => Promise<void>;
}

export function EntriesList({ entries, onEdit, onDelete }: EntriesListProps) {
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  const handleDelete = async (entryId: string) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;
    setDeletingId(entryId);
    try {
      await onDelete(entryId);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (entries.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-6 text-center">
        <p className="text-muted-foreground">No training entries yet.</p>
        <p className="text-sm text-muted-foreground mt-1">
          Use the form above to log your first session.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card">
      <div className="p-4 border-b">
        <h3 className="font-semibold tracking-tight">Recent Entries</h3>
      </div>
      <div className="divide-y">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center justify-between p-4 gap-4"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium">
                  {EQUIPMENT_LABELS[entry.equipment]}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-sm text-muted-foreground">
                  {CATEGORY_LABELS[entry.category]}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <span className="tabular-nums">{entry.hours} hrs</span>
                <span>·</span>
                <span>{formatDate(entry.date)}</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(entry)}
                className="h-8 w-8"
              >
                <Pencil className="h-4 w-4" />
                <span className="sr-only">Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(entry.id)}
                disabled={deletingId === entry.id}
                className="h-8 w-8 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Delete</span>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
