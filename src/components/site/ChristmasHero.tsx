import logoDorado from "@/assets/navidad/logo-edr-dorado.webp";
import pesebre from "@/assets/navidad/pesebre.webp";
import { CHRISTMAS, EVENTS, WHATSAPP_URL, getUpcomingEvents } from "@/data/church";
import { AnimatedSection } from "./AnimatedSection";
import { NavigationGuide } from "./NavigationGuide";
import { StarIcon, WhatsAppIcon } from "./section-icons";

// Destellos fijos (posición en %, tamaño en px): pocos y lejos del texto.
const SPARKLES = [
  { left: 6, top: 20, size: 10 },
  { left: 47, top: 13, size: 9 },
  { left: 58, top: 27, size: 14 },
  { left: 92, top: 22, size: 12 },
  { left: 88, top: 44, size: 8 },
  { left: 3, top: 58, size: 8 },
];

function formatDay(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  const monthName = new Date(Date.UTC(year, month - 1, day))
    .toLocaleString("es-MX", { month: "short", timeZone: "UTC" })
    .replace(".", "");
  return { day, month: monthName };
}

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

/** Portada de temporada: el pesebre vacío bajo la estrella y los próximos cultos. */
export function ChristmasHero() {
  const events = getUpcomingEvents(EVENTS, 4).filter((e) => e.date <= CHRISTMAS.to);

  return (
    <section
      id="inicio"
      className="christmas-hero relative isolate overflow-hidden pt-28 sm:pt-36 pb-16 text-primary-foreground"
    >
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute -z-10 hidden text-gold/60 motion-safe:animate-pulse sm:block"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            animationDelay: `${i * 450}ms`,
            animationDuration: "4s",
          }}
        >
          <StarIcon className="w-full" />
        </span>
      ))}

      <div className="max-w-6xl mx-auto px-6 lg:px-10 grid items-center gap-x-10 lg:grid-cols-[1.1fr_1fr]">
        <AnimatedSection className="text-center lg:text-left">
          <img
            src={logoDorado}
            alt="Logo de la Iglesia El Divino Redentor, Kimbilá"
            className="mx-auto lg:mx-0 h-32 w-32 md:h-36 md:w-36"
          />
          <p className="mt-6 text-[11px] md:text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] text-gold">
            {CHRISTMAS.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-[2.6rem] sm:text-6xl leading-[1.05]">
            El Divino Redentor
          </h1>
          <p className="mt-6 max-w-xl mx-auto lg:mx-0 font-display italic text-2xl sm:text-3xl leading-snug text-gold">
            {CHRISTMAS.message}
          </p>
          <p className="mt-4 max-w-xl mx-auto lg:mx-0 text-primary-foreground/80 leading-relaxed">
            {CHRISTMAS.invitation}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-7 lg:px-5 py-3 rounded-md font-medium hover:bg-primary-foreground/90 transition-colors"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Contactar por WhatsApp
            </a>
            <a
              href="#eventos"
              className="inline-flex items-center justify-center border border-primary-foreground/40 px-7 lg:px-5 py-3 rounded-md hover:bg-primary-foreground/10 transition-colors"
            >
              Ver los cultos de Navidad
            </a>
          </div>
        </AnimatedSection>

        {/* Estrella, haz de luz y pesebre. La foto tiene fondo negro: "screen" lo
            vuelve transparente y deja solo la luz sobre el rojo vino. */}
        <div
          aria-hidden="true"
          className="relative mx-auto w-full max-w-md lg:max-w-none mt-20 lg:mt-0"
        >
          <div className="relative mx-auto h-28 lg:h-64 w-px bg-gradient-to-b from-gold to-transparent">
            <StarIcon className="absolute -top-8 left-1/2 h-16 w-16 -translate-x-1/2 text-gold drop-shadow-[0_0_18px_var(--gold)]" />
          </div>
          <img
            src={pesebre}
            alt=""
            className="-mt-10 lg:-mt-16 w-full mix-blend-screen [mask-image:radial-gradient(closest-side,black_70%,transparent)]"
          />
        </div>
      </div>

      {events.length > 0 && (
        <div className="max-w-6xl mx-auto px-6 lg:px-10 mt-8">
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 border-y border-gold/30 py-8">
            {events.map((e) => {
              const { day, month } = formatDay(e.date);
              return (
                <li key={e.id} className="px-3 text-center">
                  <p className="font-display text-3xl leading-none">
                    {day} <span className="text-lg text-gold">{month}</span>
                  </p>
                  <p className="mt-2 text-sm leading-snug text-primary-foreground/90">{e.title}</p>
                  {e.time && <p className="mt-1 text-sm text-gold">{formatTime(e.time)}</p>}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <NavigationGuide />
    </section>
  );
}
