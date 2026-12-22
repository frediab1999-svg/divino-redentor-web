import belen from "@/assets/navidad/belen.webp";
import belenMovil from "@/assets/navidad/belen-movil.webp";
import {
  CHRISTMAS,
  EVENTS,
  WHATSAPP_URL,
  getEventStatus,
  getUpcomingEvents,
  type ChurchEvent,
} from "@/data/church";
import { NavigationGuide } from "./NavigationGuide";
import { StarIcon, WhatsAppIcon } from "./section-icons";

// Estrellas que parpadean sobre la foto: posición en % de la portada y tamaño en px.
// Cada tamaño de pantalla tiene las suyas, en los huecos que deja el texto.
const TWINKLES_DESKTOP = [
  { left: 3, top: 10, size: 18 },
  { left: 13, top: 9, size: 10 },
  { left: 27, top: 11, size: 14 },
  { left: 39, top: 8, size: 10 },
  { left: 49, top: 19, size: 22 },
  { left: 57, top: 11, size: 12 },
  { left: 61, top: 33, size: 16 },
  { left: 54, top: 46, size: 12 },
  { left: 68, top: 15, size: 12 },
  { left: 88, top: 12, size: 16 },
  { left: 95, top: 24, size: 12 },
  { left: 97, top: 43, size: 18 },
  { left: 2, top: 40, size: 12 },
  { left: 47, top: 57, size: 12 },
];
const TWINKLES_MOBILE = [
  { left: 68, top: 6.5, size: 12 },
  { left: 85, top: 8.5, size: 22 },
  { left: 76, top: 14, size: 15 },
  { left: 92, top: 15, size: 11 },
  { left: 12, top: 34, size: 20 },
  { left: 29, top: 37.5, size: 12 },
  { left: 71, top: 33, size: 13 },
  { left: 86, top: 36.5, size: 22 },
  { left: 80, top: 64.5, size: 18 },
  { left: 91, top: 70, size: 12 },
  { left: 74, top: 75, size: 15 },
  { left: 89, top: 78.5, size: 20 },
];

function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  const part = (options: Intl.DateTimeFormatOptions) =>
    utc.toLocaleString("es-MX", { ...options, timeZone: "UTC" });
  const weekday = part({ weekday: "long" });
  return {
    day,
    month: part({ month: "long" }),
    weekday: weekday.charAt(0).toUpperCase() + weekday.slice(1),
  };
}

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

function describe(event: ChurchEvent) {
  const date = formatDate(event.date);
  return { ...date, when: getEventStatus(event) === "today" ? "Hoy" : date.weekday };
}

function Twinkles({ stars, className }: { stars: typeof TWINKLES_MOBILE; className: string }) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 -z-10 ${className}`}>
      {stars.map((s, i) => (
        <span
          key={i}
          className="christmas-twinkle absolute text-primary-foreground"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            animationDelay: `${(i * 0.67) % 3.5}s`,
            animationDuration: `${3 + (i % 4) * 0.7}s`,
          }}
        >
          <StarIcon className="w-full" />
        </span>
      ))}
    </div>
  );
}

/** Invitación al próximo culto. Al pasar la fecha, toma su lugar el siguiente. */
function InvitationCard({ event }: { event: ChurchEvent }) {
  const { day, month, when } = describe(event);
  return (
    <div className="christmas-card rounded-md border border-gold/35 bg-primary-foreground/10 p-6 lining-nums backdrop-blur-md md:border-transparent md:bg-background md:text-primary md:shadow-2xl md:backdrop-blur-none lg:p-8">
      <p>{CHRISTMAS.cardLabel}</p>
      <time dateTime={event.date} className="mt-3 flex items-center gap-5">
        <span className="font-display text-7xl leading-none max-md:text-gold lg:text-8xl">
          {day}
        </span>
        <span className="leading-snug">
          <span className="block">{when.toLowerCase()}</span>
          <span className="block">{month}</span>
          {event.time && <strong className="block">{formatTime(event.time)}</strong>}
        </span>
      </time>
      <h2 className="mt-5 border-t border-gold/35 pt-4 md:border-border font-display text-2xl leading-tight lg:text-[1.75rem]">
        {event.title}
      </h2>
      {event.location && <p className="mt-1.5 text-sm">{event.location}</p>}
    </div>
  );
}

function ServiceDate({ event }: { event: ChurchEvent }) {
  const { day, when } = describe(event);
  return (
    <li className="flex items-center gap-5 border-t border-gold/40 py-3.5 md:flex-1 md:pb-0">
      <time
        dateTime={event.date}
        className="w-10 shrink-0 font-display text-3xl leading-none text-gold lining-nums"
      >
        {day}
      </time>
      <div>
        <p className="font-medium leading-snug">{event.title}</p>
        <p className="text-sm text-primary-foreground/85">
          {when}
          {event.time && `, ${formatTime(event.time)}`}
        </p>
      </div>
    </li>
  );
}

/** Portada de temporada: noche de Belén e invitación al próximo culto. */
export function ChristmasHero() {
  const [next, ...later] = getUpcomingEvents(EVENTS, 4).filter((e) => e.date <= CHRISTMAS.to);

  return (
    <>
      {/* El padding inferior sigue la altura del pueblo en la foto: el texto no lo tapa. */}
      <section
        id="inicio"
        className="christmas-hero relative isolate flex min-h-svh flex-col overflow-hidden pt-28 pb-[max(18rem,47vw)] text-primary-foreground md:pt-24 md:pb-[max(18rem,21vw)]"
      >
        <picture>
          <source media="(max-width: 767px)" srcSet={belenMovil} />
          <img
            src={belen}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[left_bottom]"
          />
        </picture>
        <div aria-hidden="true" className="christmas-hero-veil absolute inset-0 -z-10" />
        <Twinkles stars={TWINKLES_MOBILE} className="md:hidden" />
        <Twinkles stars={TWINKLES_DESKTOP} className="hidden md:block" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-x-10 px-5 md:grid-cols-[1fr_19rem] lg:grid-cols-[1fr_22rem] lg:px-6 xl:px-10">
          <div>
            <h1 className="max-w-[11em] font-display text-[2.75rem] leading-[1.05] font-semibold text-balance md:text-5xl lg:text-7xl xl:text-[5.25rem]">
              {CHRISTMAS.headline}
            </h1>
            <p className="mt-5 max-w-md leading-relaxed lg:text-lg">{CHRISTMAS.invitation}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gold px-6 font-semibold text-foreground transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                Contactar por WhatsApp
              </a>
              <a
                href="#eventos"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-primary-foreground/70 px-6 font-semibold transition-colors hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Ver los cultos
              </a>
            </div>
          </div>

          {/* La estrella de Belén guía hacia la invitación. */}
          <div className="mt-12 md:mt-0">
            <div aria-hidden="true" className="relative mx-auto h-20 w-0.5 md:h-24">
              <span className="christmas-beam absolute inset-0 bg-gradient-to-b from-gold to-gold/20" />
              <StarIcon className="christmas-star absolute -top-4 left-1/2 h-14 w-14 -translate-x-1/2 text-gold" />
            </div>
            {next && <InvitationCard event={next} />}
          </div>
        </div>

        {later.length > 0 && (
          <div className="mx-auto mt-8 w-full max-w-7xl px-5 lg:mt-12 lg:px-6 xl:px-10">
            <ul aria-label="Más cultos de Navidad" className="md:flex md:gap-6">
              {later.map((e) => (
                <ServiceDate key={e.id} event={e} />
              ))}
            </ul>
          </div>
        )}
      </section>

      <div className="bg-background pb-4">
        <NavigationGuide />
      </div>
    </>
  );
}
