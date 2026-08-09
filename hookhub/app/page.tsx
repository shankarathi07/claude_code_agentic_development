import { hooks, type Hook } from "@/data/hooks";

function HookCard({ hook }: { hook: Hook }) {
  return (
    <a
      href={hook.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col gap-3 rounded-xl border border-black/[.08] bg-white p-5 transition-colors hover:border-black/[.15] dark:border-white/[.145] dark:bg-white/[.03] dark:hover:border-white/[.25]"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-foreground">{hook.name}</h2>
        <span className="shrink-0 rounded-full bg-black/[.06] px-2.5 py-1 text-xs font-medium text-foreground dark:bg-white/[.08]">
          {hook.category}
        </span>
      </div>
      <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {hook.description}
      </p>
      <span className="mt-auto text-sm font-medium text-foreground/80">
        View on GitHub &rarr;
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background font-sans">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-16 sm:px-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            hookhub
          </h1>
          <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            A curated directory of cool, open-source Claude Code hooks. Click
            a card to check out the source repo.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hooks.map((hook) => (
            <HookCard key={hook.repoUrl} hook={hook} />
          ))}
        </div>
      </main>
    </div>
  );
}
