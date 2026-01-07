"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Coach } from "@/lib/types";
import { getCoaches, addCoach, deleteCoach } from "@/lib/supabase/queries";
import Link from "next/link";

const ADMIN_PIN = "1234"; // Simple PIN for admin access

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [pin, setPin] = React.useState("");
  const [pinError, setPinError] = React.useState(false);

  const [coaches, setCoaches] = React.useState<Coach[]>([]);
  const [newCoachName, setNewCoachName] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(true);
  const [isAdding, setIsAdding] = React.useState(false);
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  const loadCoaches = React.useCallback(async () => {
    try {
      const data = await getCoaches();
      setCoaches(data);
    } catch (error) {
      console.error("Failed to load coaches:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (isAuthenticated) {
      loadCoaches();
    }
  }, [isAuthenticated, loadCoaches]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleAddCoach = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCoachName.trim()) return;

    setIsAdding(true);
    try {
      await addCoach(newCoachName.trim());
      setNewCoachName("");
      await loadCoaches();
    } catch (error) {
      console.error("Failed to add coach:", error);
      alert("Failed to add instructor. The name might already exist.");
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteCoach = async (id: string, name: string) => {
    if (
      !confirm(
        `Are you sure you want to delete "${name}"? This will also delete all their training entries.`
      )
    ) {
      return;
    }

    setDeletingId(id);
    try {
      await deleteCoach(id);
      await loadCoaches();
    } catch (error) {
      console.error("Failed to delete coach:", error);
    } finally {
      setDeletingId(null);
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen">
        <div className="max-w-sm mx-auto px-4 py-16">
          <div className="mb-8">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back to app
            </Link>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <h1 className="text-lg font-semibold tracking-tight mb-4">
              Admin Access
            </h1>
            <form onSubmit={handlePinSubmit}>
              <div className="mb-4">
                <Label htmlFor="pin" className="text-sm text-muted-foreground">
                  Enter PIN
                </Label>
                <Input
                  id="pin"
                  type="password"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setPinError(false);
                  }}
                  placeholder="••••"
                  className="mt-1.5"
                  autoFocus
                />
                {pinError && (
                  <p className="text-sm text-destructive mt-1.5">
                    Incorrect PIN
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full">
                Enter
              </Button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-xl mx-auto px-4 py-8 sm:py-12">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold tracking-tight">
                Admin Panel
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Manage instructors
              </p>
            </div>
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back to app
            </Link>
          </div>
        </header>

        <div className="rounded-lg border bg-card p-5 mb-6">
          <h2 className="font-semibold tracking-tight mb-4">Add Instructor</h2>
          <form onSubmit={handleAddCoach} className="flex gap-3">
            <Input
              value={newCoachName}
              onChange={(e) => setNewCoachName(e.target.value)}
              placeholder="Instructor name"
              className="flex-1"
            />
            <Button type="submit" disabled={!newCoachName.trim() || isAdding}>
              {isAdding ? "Adding..." : "Add"}
            </Button>
          </form>
        </div>

        <div className="rounded-lg border bg-card">
          <div className="p-4 border-b">
            <h2 className="font-semibold tracking-tight">Instructors</h2>
          </div>
          {isLoading ? (
            <div className="p-6 text-center text-muted-foreground">
              Loading...
            </div>
          ) : coaches.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground">
              No instructors yet. Add one above.
            </div>
          ) : (
            <div className="divide-y">
              {coaches.map((coach) => (
                <div
                  key={coach.id}
                  className="flex items-center justify-between p-4"
                >
                  <span>{coach.name}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteCoach(coach.id, coach.name)}
                    disabled={deletingId === coach.id}
                    className="h-8 w-8 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
