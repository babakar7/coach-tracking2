"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  children: React.ReactNode;
  className?: string;
}

interface SelectItemProps {
  value: string;
  children: React.ReactNode;
}

const SelectContext = React.createContext<{
  value: string;
  onValueChange: (value: string) => void;
  setOpen: (open: boolean) => void;
} | null>(null);

export function Select({
  value,
  onValueChange,
  placeholder = "Select...",
  children,
  className,
}: SelectProps) {
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const selectedItem = React.Children.toArray(children).find(
    (child): child is React.ReactElement<SelectItemProps> =>
      React.isValidElement<SelectItemProps>(child) && child.props.value === value
  );

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <SelectContext.Provider value={{ value, onValueChange, setOpen }}>
      <div ref={containerRef} className={cn("relative", className)}>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={cn(
            "inline-flex w-full items-center justify-between gap-2 whitespace-nowrap",
            "rounded-md border border-input bg-background px-3 py-2 text-sm",
            "ring-offset-background placeholder:text-muted-foreground",
            "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "transition-colors duration-150"
          )}
        >
          <span className={cn(!value && "text-muted-foreground")}>
            {selectedItem ? selectedItem.props.children : placeholder}
          </span>
          <ChevronDown className={cn(
            "h-4 w-4 opacity-50 transition-transform duration-150",
            open && "rotate-180"
          )} />
        </button>
        {open && (
          <div className={cn(
            "absolute z-50 mt-1 w-full",
            "rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
            "animate-in fade-in-0 zoom-in-95"
          )}>
            {children}
          </div>
        )}
      </div>
    </SelectContext.Provider>
  );
}

export function SelectItem({ value, children }: SelectItemProps) {
  const context = React.useContext(SelectContext);
  if (!context) throw new Error("SelectItem must be used within Select");

  const isSelected = context.value === value;

  return (
    <button
      type="button"
      onClick={() => {
        context.onValueChange(value);
        context.setOpen(false);
      }}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center",
        "rounded-sm px-2 py-1.5 text-sm outline-none",
        "transition-colors duration-150",
        isSelected ? "bg-accent text-accent-foreground" : "hover:bg-muted"
      )}
    >
      {children}
    </button>
  );
}
