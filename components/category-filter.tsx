import type { HookCategory } from "@/data/hooks";
import { CATEGORY_META } from "@/lib/categories";

type CategoryFilterProps = {
  active: HookCategory | "all";
  onChange: (category: HookCategory | "all") => void;
};

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  const categories = Object.keys(CATEGORY_META) as HookCategory[];

  return (
    <div className="flex flex-wrap gap-2">
      <FilterPill
        label="All"
        pressed={active === "all"}
        onClick={() => onChange("all")}
      />
      {categories.map((category) => (
        <FilterPill
          key={category}
          label={CATEGORY_META[category].label}
          pressed={active === category}
          onClick={() => onChange(category)}
        />
      ))}
    </div>
  );
}

function FilterPill({
  label,
  pressed,
  onClick,
}: {
  label: string;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 ${
        pressed
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-card text-foreground hover:bg-chip"
      }`}
    >
      {label}
    </button>
  );
}
