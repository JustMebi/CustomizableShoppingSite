import { LayoutGrid, List, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export type CardView = "floating" | "list" | "wallet";

interface ViewToggleProps {
  view: CardView;
  onViewChange: (view: CardView) => void;
}

const views: { id: CardView; icon: typeof LayoutGrid; label: string }[] = [
  { id: "floating", icon: LayoutGrid, label: "Grid" },
  { id: "list", icon: List, label: "List" },
  { id: "wallet", icon: Layers, label: "Cards" },
];

export const ViewToggle = ({ view, onViewChange }: ViewToggleProps) => {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
      {views.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => onViewChange(id)}
          className={cn(
            "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all",
            view === id
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
          aria-label={label}
        >
          <Icon className="h-4 w-4" />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
};
