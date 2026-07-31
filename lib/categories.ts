import type { HookCategory } from "@/data/hooks";

export const CATEGORY_META: Record<
  HookCategory,
  { label: string; badge: string }
> = {
  formatting: {
    label: "Formatting",
    badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  security: {
    label: "Security",
    badge: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
  notifications: {
    label: "Notifications",
    badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  observability: {
    label: "Observability",
    badge: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  },
  testing: {
    label: "Testing",
    badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  context: {
    label: "Context",
    badge: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  workflow: {
    label: "Workflow",
    badge: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
};
