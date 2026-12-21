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

function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  const part = (options: Intl.DateTimeFormatOptions) =>
    utc.toLocaleString("es-MX", { ...options, timeZone: "UTC" });
  const weekday = part({ weekday: "long" });
  return {
    day,
    month: part({ month: "short" }).replace(".", ""),
    weekday: weekday.charAt(0).toUpperCase() + weekday.slice(1),
  };
}

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

function ServiceDate({ event }: { event: ChurchEvent }) {
  const { day, month, weekday } = formatDate(event.date);
  const when = getEventStatus(event) === "today" ? "Hoy" : weekday;
  return (
    <li className="flex items-center gap-5 border-b border-gold/20 py-4 last:border-b-0 md:block md:flex-1 md:border-b-0 md:px-3 md:py-0 md:text-center">
      <time
        dateTime={event.date}
        className="w-20 shrink-0 font-display text-2xl leading-none text-gold md:block md:w-auto md:text-3xl"
      >
        {day} {month}
      </time>
      <div className="md:mt-3">
        <p className="font-semibold leading-snug">{event.title}</p>
        <p className="mt-0.5 text-sm text-primary-foreground/85">
          {when}
          {event.time && `, ${formatTime(event.time)}`}
        </p>
      </div>
    </li>
  );
}

/** Portada de temporada: noche de Belén, la estrella y los próximos cultos. */
export function ChristmasHero() {
  const events = getUpcomingEvents(EVENTS, 4).filter((e) => e.date <= CHRISTMAS.to);

  return (
    <>
      {/* El padding inferior sigue la altura del pueblo en la foto: el texto no lo tapa. */}
      <section
        id="inicio"
        className="christmas-hero relative isolate flex min-h-svh flex-col overflow-hidden pb-[max(16rem,47vw)] text-primary-foreground md:pb-[max(18rem,21vw)]"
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

        {/* Estrella de Belén: su haz de luz baja hasta el nombre de la iglesia. */}
        <div
          aria-hidden="true"
          className="relative mx-auto mt-24 h-24 w-0.5 bg-gradient-to-b from-gold to-transparent md:h-28"
        >
          <StarIcon className="christmas-star absolute -top-4 left-1/2 h-16 w-16 -translate-x-1/2 text-gold" />
        </div>

        <div className="mx-auto w-full max-w-5xl px-6 text-center lg:px-10">
          <p className="mt-3 text-gold">{CHRISTMAS.eyebrow}</p>
          <h1 className="mt-2 font-display text-[2.6rem] leading-[1.08] text-balance sm:text-6xl lg:text-7xl">
            El Divino Redentor
          </h1>
          <p className="mx-auto mt-5 font-display text-xl leading-snug text-balance text-gold sm:text-2xl">
            {CHRISTMAS.message}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gold px-7 font-medium text-foreground transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Contactar por WhatsApp
            </a>
            <a
              href="#eventos"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-primary-foreground/70 px-7 font-medium transition-colors hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Ver los cultos
            </a>
          </div>
        </div>

        {events.length > 0 && (
          <div className="mx-auto mt-10 w-full max-w-6xl px-6 lg:mt-14 lg:px-10">
            <ul
              aria-label="Próximos cultos de Navidad"
              className="border-t border-gold/40 pt-2 md:flex md:pt-7"
            >
              {events.map((e) => (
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
