import { createClient } from "./client";
import { Coach, TrainingEntry, TrainingStats } from "@/lib/types";
import { Equipment, Category } from "@/lib/constants";

const supabase = createClient();

// Coaches
export async function getCoaches(): Promise<Coach[]> {
  const { data, error } = await supabase
    .from("coaches")
    .select("*")
    .order("name");

  if (error) throw error;
  return data || [];
}

export async function addCoach(name: string): Promise<Coach> {
  const { data, error } = await supabase
    .from("coaches")
    .insert({ name })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteCoach(id: string): Promise<void> {
  const { error } = await supabase.from("coaches").delete().eq("id", id);
  if (error) throw error;
}

// Training Entries
export async function getEntriesByCoach(coachId: string): Promise<TrainingEntry[]> {
  const { data, error } = await supabase
    .from("training_entries")
    .select("*")
    .eq("coach_id", coachId)
    .order("date", { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function addEntry(
  entry: Omit<TrainingEntry, "id" | "created_at" | "updated_at">
): Promise<TrainingEntry> {
  const { data, error } = await supabase
    .from("training_entries")
    .insert(entry)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateEntry(
  id: string,
  entry: Partial<Omit<TrainingEntry, "id" | "created_at" | "updated_at">>
): Promise<TrainingEntry> {
  const { data, error } = await supabase
    .from("training_entries")
    .update(entry)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteEntry(id: string): Promise<void> {
  const { error } = await supabase.from("training_entries").delete().eq("id", id);
  if (error) throw error;
}

// Stats calculation
export function calculateStats(entries: TrainingEntry[]): TrainingStats {
  const stats: TrainingStats = {
    reformer: { personal_practice: 0, observation: 0, total: 0 },
    mat: { personal_practice: 0, observation: 0, total: 0 },
    chair: { personal_practice: 0, observation: 0, total: 0 },
    grandTotal: 0,
  };

  for (const entry of entries) {
    const equipment = entry.equipment as Equipment;
    const category = entry.category as Category;
    stats[equipment][category] += entry.hours;
    stats[equipment].total += entry.hours;
    stats.grandTotal += entry.hours;
  }

  return stats;
}
