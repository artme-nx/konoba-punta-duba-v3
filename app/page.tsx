import { RadialHub } from "@/components/radial-hub";
import { ScrollSpine } from "@/components/scroll-spine";
import { SpineSection } from "@/components/spine-section";
import { SiteMark } from "@/components/site-mark";
import {
  AMBIENT_TEXT,
  CONTACT_LINKS,
  MENU_GROUPS,
  MENU_NOTE,
  REVIEWS,
  RT_TEXT,
  SITE,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <SiteMark />
      <RadialHub />

      <ScrollSpine>
        <SpineSection id="meni" index="01" label="Meni" kicker="Iz mora, s roštilja, za kraj" side="left">
          <div data-reveal className="space-y-8">
            {MENU_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-2xl">{group.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-label rounded-full border border-border px-3 py-1.5 text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{MENU_NOTE}</p>
          </div>
        </SpineSection>

        <SpineSection id="ambijent" index="02" label="Ambijent" kicker="Terasa, more, svaka večer" side="right">
          <div data-reveal className="max-w-md space-y-4">
            {AMBIENT_TEXT.map((p) => (
              <p key={p} className="text-base leading-relaxed text-foreground/90">
                {p}
              </p>
            ))}
            <p className="text-label text-terracotta">{SITE.hours}</p>
          </div>
        </SpineSection>

        <SpineSection id="rt" index="03" label="Rt & lokacija" kicker="Grgečeva ul. 4, centar Vira" side="left">
          <div data-reveal className="max-w-md space-y-4">
            {RT_TEXT.map((p) => (
              <p key={p} className="text-base leading-relaxed text-foreground/90">
                {p}
              </p>
            ))}
            <a
              href={SITE.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="text-label inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 transition-colors duration-(--duration-micro) hover:border-terracotta hover:text-terracotta"
            >
              Otvori u kartama
            </a>
          </div>
        </SpineSection>

        <SpineSection id="recenzije" index="04" label="Gosti govore" kicker="Tripadvisor · iskreno, bez uljepšavanja" side="right">
          <div data-reveal className="max-w-md space-y-6">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-5xl text-terracotta">{SITE.tripadvisor.rating}</span>
              <span className="text-label text-muted-foreground">
                / 5 · {SITE.tripadvisor.count} recenzija
                <br />
                {SITE.tripadvisor.rank}
              </span>
            </div>
            <p className="text-base leading-relaxed text-foreground/90">{REVIEWS.summary}</p>
            <ul className="space-y-4 border-t border-border pt-4">
              {REVIEWS.quotes.map((q) => (
                <li key={q.text}>
                  <p className="font-display text-lg italic leading-snug text-foreground">“{q.text}”</p>
                  <p className="text-label mt-1.5 text-muted-foreground">{q.source}</p>
                </li>
              ))}
            </ul>
            <a
              href={SITE.tripadvisor.href}
              target="_blank"
              rel="noreferrer"
              className="text-label inline-block text-muted-foreground underline decoration-border underline-offset-4 transition-colors duration-(--duration-micro) hover:text-terracotta"
            >
              Pročitaj sve recenzije na Tripadvisoru
            </a>
          </div>
        </SpineSection>

        <SpineSection id="kontakt" index="05" label="Kontakt" kicker="Vir, svaki dan od 17h" side="left">
          <div data-reveal className="max-w-md space-y-6">
            <ul className="space-y-3">
              {CONTACT_LINKS.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-baseline justify-between gap-4 border-b border-border py-3 transition-colors duration-(--duration-micro) hover:border-terracotta"
                  >
                    <span className="text-label text-muted-foreground">{c.label}</span>
                    <span className="text-right transition-colors duration-(--duration-micro) group-hover:text-terracotta">
                      {c.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={SITE.phoneHref}
              className="text-label inline-block rounded-full bg-(--button-primary-bg) px-7 py-3.5 text-(--button-primary-fg) transition-colors duration-(--duration-micro) hover:bg-(--button-primary-hover-bg) hover:text-(--button-primary-hover-fg)"
            >
              Rezervirajte stol — {SITE.phone}
            </a>
          </div>

          <footer className="mt-16 flex flex-col gap-2 border-t border-border pt-6 text-label text-muted-foreground md:flex-row md:items-center md:justify-between">
            <span>© 2026 {SITE.fullName}</span>
            <span>{SITE.address}</span>
          </footer>
        </SpineSection>
      </ScrollSpine>
    </>
  );
}
