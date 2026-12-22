import { createFileRoute } from "@tanstack/react-router";
import { HistoryTimeline } from "@/components/site/HistoryTimeline";
import { Navbar } from "@/components/site/Navbar";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteLink } from "@/components/site/SiteLink";

const DESCRIPTION =
  "Conoce los inicios, el crecimiento y los momentos significativos de nuestra congregación.";

export const Route = createFileRoute("/historia")({
  head: () => ({
    meta: [
      { title: "Nuestra historia — Iglesia El Divino Redentor, Kimbilá" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Nuestra historia — Iglesia El Divino Redentor" },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <header className="bg-primary px-6 pt-28 pb-14 text-primary-foreground sm:pt-32 sm:pb-16 lg:px-10">
          <div className="mx-auto max-w-3xl">
            <SiteLink
              href="#inicio"
              className="-ml-1 inline-flex min-h-11 items-center px-1 text-sm text-primary-foreground/85 transition-colors hover:text-gold"
            >
              ← Volver al inicio
            </SiteLink>
            <h1 className="mt-3 font-display text-4xl leading-tight text-balance sm:text-5xl">
              Una herencia de fe en Kimbilá
            </h1>
            <p className="mt-4 max-w-xl leading-relaxed text-primary-foreground/85 sm:text-lg">
              {DESCRIPTION}
            </p>
          </div>
        </header>
        <HistoryTimeline />
      </main>
      <SiteFooter />
    </div>
  );
}
