import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start justify-center gap-6 px-4 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        This page does not exist, or it has moved.
      </p>
      <Button asChild size="lg">
        <Link href="/">Back to WorkBot</Link>
      </Button>
    </main>
  );
}
