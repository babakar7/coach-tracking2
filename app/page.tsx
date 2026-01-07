"use client";

import * as React from "react";
import { CoachSelector } from "@/components/coach-selector";
import { CoachDashboard } from "@/components/coach-dashboard";
import { Coach } from "@/lib/types";
import { getCoaches } from "@/lib/supabase/queries";
import Link from "next/link";

export default function HomePage() {
  const [coaches, setCoaches] = React.useState<Coach[]>([]);
  const [selectedCoachId, setSelectedCoachId] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    async function loadCoaches() {
      try {
        const data = await getCoaches();
        setCoaches(data);
      } catch (error) {
        console.error("Failed to load coaches:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadCoaches();
  }, []);

  const selectedCoach = coaches.find((c) => c.id === selectedCoachId);

  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold tracking-tight">
                Pilates Training Tracker
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Track your instructor certification progress
              </p>
            </div>
            <Link
              href="/admin"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Admin
            </Link>
          </div>
        </header>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-muted-foreground">Loading...</div>
          </div>
        ) : coaches.length === 0 ? (
          <div className="rounded-lg border bg-card p-8 text-center">
            <p className="text-muted-foreground">No instructors found.</p>
            <p className="text-sm text-muted-foreground mt-2">
              Go to the{" "}
              <Link href="/admin" className="text-foreground underline">
                admin page
              </Link>{" "}
              to add instructors.
            </p>
          </div>
        ) : !selectedCoach ? (
          <div className="flex flex-col items-center py-12">
            <CoachSelector
              coaches={coaches}
              selectedCoachId={selectedCoachId}
              onSelect={setSelectedCoachId}
            />
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <button
                onClick={() => setSelectedCoachId(null)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Back to instructor selection
              </button>
            </div>
            <CoachDashboard coach={selectedCoach} />
          </div>
        )}
      </div>
    </main>
  );
}
