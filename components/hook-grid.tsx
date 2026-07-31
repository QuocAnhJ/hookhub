"use client";

import { useState } from "react";
import type { Hook, HookCategory } from "@/data/hooks";
import { CategoryFilter } from "@/components/category-filter";
import { HookCard } from "@/components/hook-card";

export function HookGrid({ hooks }: { hooks: Hook[] }) {
  const [active, setActive] = useState<HookCategory | "all">("all");

  const visible =
    active === "all" ? hooks : hooks.filter((hook) => hook.category === active);

  return (
    <div className="flex flex-col gap-6">
      <CategoryFilter active={active} onChange={setActive} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((hook) => (
          <HookCard key={hook.slug} hook={hook} />
        ))}
      </div>
    </div>
  );
}
