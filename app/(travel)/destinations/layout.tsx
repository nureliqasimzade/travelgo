import Link from "next/link";
import { ReactNode } from "react";
import Container from "@/components/Container";
import { continents } from "@/lib/destinations";

export default function DestinationsLayout({ children }: { children: ReactNode }) {
  return (
    <Container className="py-10">
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-2xl bg-surface p-5 shadow-sm dark:bg-slate-800">
          <h2 className="mb-4 text-lg font-bold text-primary">Continents</h2>

          <div className="flex flex-wrap gap-3 md:flex-col">
            <Link href="/destinations" className="transition hover:text-primary">
              🌍 All
            </Link>

            {continents.map((continent) => (
              <Link
                key={continent}
                href={{
                  pathname: "/destinations",
                  query: { continent },
                }}
                className="transition hover:text-primary"
              >
                {continent}
              </Link>
            ))}
          </div>
        </aside>

        <section className="min-w-0">{children}</section>
      </div>
    </Container>
  );
}
