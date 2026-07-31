import { hooks } from "@/data/hooks";
import { HookGrid } from "@/components/hook-grid";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-16 sm:px-10">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            HookHub
          </h1>
          <p className="text-muted">
            Browse and discover open-source hooks for Claude Code.
          </p>
        </header>

        <HookGrid hooks={hooks} />
      </main>
    </div>
  );
}
