import { Sun, Moon, Palette } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const accentColors = [
  { id: "amber", label: "Amber", color: "hsl(38 92% 50%)" },
  { id: "emerald", label: "Emerald", color: "hsl(160 84% 39%)" },
  { id: "rose", label: "Rose", color: "hsl(346 77% 50%)" },
  { id: "violet", label: "Violet", color: "hsl(262 83% 58%)" },
] as const;

export const ThemeSwitcher = () => {
  const { mode, accent, toggleMode, setAccent } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button 
          className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
          aria-label="Theme settings"
        >
          <Palette className="h-5 w-5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel className="text-xs uppercase tracking-wider text-muted-foreground">
          Mode
        </DropdownMenuLabel>
        <DropdownMenuItem onClick={toggleMode} className="gap-3">
          {mode === "light" ? (
            <>
              <Moon className="h-4 w-4" />
              Switch to Dark
            </>
          ) : (
            <>
              <Sun className="h-4 w-4" />
              Switch to Light
            </>
          )}
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuLabel className="text-xs uppercase tracking-wider text-muted-foreground">
          Accent Color
        </DropdownMenuLabel>
        {accentColors.map((color) => (
          <DropdownMenuItem
            key={color.id}
            onClick={() => setAccent(color.id)}
            className="gap-3"
          >
            <span
              className={cn(
                "h-4 w-4 rounded-full border-2",
                accent === color.id ? "border-foreground" : "border-transparent"
              )}
              style={{ backgroundColor: color.color }}
            />
            {color.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
