import { hooks } from "@/data/hooks";
import { HookGrid } from "@/components/hook-grid";
import { HeroDefault } from "@/components/heros/hero-default";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <HeroDefault />
      <main id="hooks" className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-16 sm:px-10">
        <HookGrid hooks={hooks} />
      </main>
    </div>
  );
}
