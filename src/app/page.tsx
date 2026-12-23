import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/" className="font-semibold tracking-tight">
            WorkBot
          </Link>
          <Button asChild variant="ghost">
            <Link href="/settings">Settings</Link>
          </Button>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start justify-center gap-6 px-4 py-16">
        <h1 className="text-4xl font-semibold tracking-tight">WorkBot</h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          WorkBot is an enterprise workflow platform. It is being built to take
          on routine work with AI agents, so teams can hand off a task and
          follow it until it is done.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/settings">Open settings</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            {/* An API route is not a page, so this is a plain link. */}
            <a href="/api/health">Check health</a>
          </Button>
        </div>
      </main>
    </>
  );
}
