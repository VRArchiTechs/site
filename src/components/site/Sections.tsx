import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { useState } from "react";
import {
  filters,
  heroAlt,
  projects,
  services,
  studies,
  villa,
  type Filter,
  type Project,
} from "@/content/portfolio";

export const wrap = "mx-auto max-w-[1520px] px-5 md:px-10 lg:px-16";
export const label = "text-xs font-medium tracking-[0.17em] uppercase";
export const display =
  "text-[clamp(2.15rem,4.8vw,4.5rem)] leading-[1.06] font-light tracking-[-0.05em]";
const action = "inline-flex items-center gap-3 border-b pb-2 text-sm font-medium";
export const heroSrc = "/images/preview/landing-wide.webp";
export const heroSet = "/images/preview/landing.webp 1000w, " + heroSrc + " 1920w";

export function HomeHero() {
  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[530px] overflow-hidden bg-espresso text-bone"
    >
      <img
        src={heroSrc}
        srcSet={heroSet}
        sizes="100vw"
        alt={heroAlt}
        width="1920"
        height="1080"
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[53%_center]"
      />
      <div className="absolute inset-0 bg-linear-to-t from-espresso/85 via-espresso/10 to-espresso/50" />
      <div className="absolute inset-0 bg-linear-to-r from-espresso/35 to-transparent" />
      <div className={wrap + " relative flex h-full flex-col justify-end pb-9 md:pb-12"}>
        <p className="mb-6 text-[11px] font-medium tracking-[0.13em] uppercase sm:text-xs sm:tracking-[0.22em]">
          Architecture · Interiors · Visualisation
        </p>
        <h1 className="text-[clamp(2.35rem,10.6vw,7.5rem)] leading-[1.01] font-light tracking-[-0.06em] sm:text-[clamp(3rem,7.6vw,7.5rem)]">
          From the first line
          <br />
          to the <span className="font-medium">final detail.</span>
        </h1>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-bone/40 pt-5 md:mt-16">
          <a href="#work" className={label + " flex items-center gap-3"}>
            Explore selected work <ArrowDown size={18} />
          </a>
          <span className="text-sm text-bone/90">Gandhinagar, Gujarat</span>
        </div>
      </div>
    </section>
  );
}

export function PortfolioDownload() {
  return (
    <a className={action} href="/VR-ArchiTechs-Portfolio.pdf" download>
      Download portfolio <span className="font-normal opacity-75">PDF</span>
      <Download size={16} />
    </a>
  );
}

function Card({ item, featured = false }: { item: Project; featured?: boolean }) {
  const study = item.category === "Visualisation";
  return (
    <Link
      to="/work/$slug"
      params={{ slug: item.slug }}
      data-cursor="view"
      className={
        "group block " +
        (featured
          ? "md:col-span-2 md:grid md:grid-cols-[1.8fr_1fr] md:items-center md:gap-10 lg:gap-16"
          : "")
      }
    >
      <div className="overflow-hidden bg-linen">
        <img
          src={"/images/preview/" + item.slug + ".webp"}
          alt={item.images[0]!.caption}
          loading="lazy"
          width={item.width}
          height={item.height}
          className={
            "w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.035] " +
            (study ? "aspect-[3/4]" : "aspect-video")
          }
        />
      </div>
      <div className={featured ? "mt-5 md:mt-0" : "mt-5"}>
        <p className={label + " text-forest-deep"}>
          {study ? item.type : item.location + " · " + item.year}
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <h3
            className={
              "leading-tight tracking-[-0.04em] " +
              (featured ? "text-3xl lg:text-[clamp(2rem,3.4vw,3.75rem)]" : "text-2xl lg:text-3xl")
            }
          >
            {item.title}
          </h3>
          {!featured && <ArrowUpRight className="shrink-0" strokeWidth={1.4} />}
        </div>
        {!study && <p className="mt-2 text-base text-muted-foreground">{item.scope}</p>}
        {featured && (
          <>
            <p className="mt-4 font-serif text-lg italic text-forest-deep">{item.type}</p>
            <span className={action + " mt-6"}>
              Explore the project <ArrowUpRight size={17} />
            </span>
          </>
        )}
      </div>
    </Link>
  );
}

export function WorkSection({
  standalone = false,
  filter = "All",
}: {
  standalone?: boolean;
  filter?: Filter;
}) {
  const Heading = standalone ? "h1" : "h2";
  const items = projects.filter((p) => filter === "All" || filter === p.category);
  return (
    <section
      id="work"
      className={wrap + " pb-20 md:pb-28 " + (standalone ? "pt-32 md:pt-40" : "pt-20 md:pt-28")}
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className={label + " mb-4 text-forest"}>Portfolio</p>
          <Heading className={display}>
            Selected <span className="font-medium">work</span>
          </Heading>
        </div>
        {standalone ? (
          <nav className="flex flex-wrap gap-x-5 gap-y-1" aria-label="Filter projects">
            {filters.map((f) => (
              <Link
                key={f}
                to="/work"
                search={f === "All" ? {} : { filter: f }}
                resetScroll={false}
                aria-current={f === filter ? "page" : false}
                className={
                  "border-b py-3 text-sm " +
                  (f === filter
                    ? "border-forest font-bold"
                    : "border-transparent hover:border-current")
                }
              >
                {f}
              </Link>
            ))}
          </nav>
        ) : (
          <PortfolioDownload />
        )}
      </div>
      {items.length > 0 && (
        <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {items.map((p, i) => (
            <Card key={p.slug} item={p} featured={i === 0 && items.length !== 2} />
          ))}
        </div>
      )}
      {standalone && (
        <>
          {(filter === "All" || filter === "Visualisation") && <StudiesSection embedded />}
          <div className="mt-14 flex flex-wrap justify-between gap-8 border-t pt-8">
            <PortfolioDownload />
            <Link className={action} to="/contact">
              Start a project <ArrowUpRight size={18} />
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export function ServicesSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      id="services"
      className={"bg-forest-deep text-bone " + (standalone ? "pt-16 md:pt-20" : "")}
    >
      <div className={wrap + " py-20 md:py-28"}>
        <p className={label + " mb-5 text-bone/80"}>What we do</p>
        <Heading className={display}>
          One studio, <span className="font-medium">four disciplines.</span>
        </Heading>
        <div className="mt-12 grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const content = (
              <>
                <div className="flex items-center justify-between text-bone/80">
                  <span className={label}>0{i + 1}</span>
                  <ArrowUpRight
                    size={20}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
                <h3 className="mt-6 text-[clamp(1.45rem,2.2vw,2rem)] leading-tight tracking-tight lg:min-h-[2.5em]">
                  {s.name}
                </h3>
                <p className="mt-3 max-w-sm leading-relaxed text-bone/80">{s.description}</p>
              </>
            );
            const style = "group border-t border-bone/40 pt-5 hover:border-bone";
            return s.filter === "Structure" ? (
              <Link key={s.name} className={style} to="/work/$slug" params={{ slug: villa.slug }}>
                {content}
              </Link>
            ) : (
              <Link key={s.name} className={style} to="/work" search={{ filter: s.filter }}>
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Comparison({ detail = false }: { detail?: boolean }) {
  const [position, setPosition] = useState(50);
  return (
    <section className="bg-linen" aria-label="Compare villa render and photograph">
      <div
        className={
          wrap + " grid items-center gap-9 py-16 md:py-24 lg:grid-cols-[1fr_1.65fr] lg:gap-16"
        }
      >
        <div>
          <p className={label + " mb-5 text-forest-deep"}>Harekrushna Villa · Radhanpur</p>
          <h2 className={display}>
            From vision
            <br />
            to <span className="font-medium">reality.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            Compare the original design with the completed home. The columns and pediment stayed,
            while the ivory finish gave way to warmer tones on site.
          </p>
          {!detail && (
            <Link to="/work/$slug" params={{ slug: villa.slug }} className={action + " mt-7"}>
              See plans and site photos <ArrowUpRight size={17} />
            </Link>
          )}
        </div>
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden bg-espresso focus-within:ring-4 focus-within:ring-forest focus-within:ring-offset-4">
            <img
              src="/images/preview/built.webp"
              alt="Completed villa in Radhanpur"
              loading="lazy"
              className="size-full object-cover"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: "inset(0 " + (100 - position) + "% 0 0)" }}
            >
              <img
                src="/images/preview/harekrushna-villa.webp"
                alt="Original façade render"
                loading="lazy"
                className="size-full scale-[1.15] object-cover object-[54%_center]"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-bone"
              style={{ left: position + "%" }}
            >
              <span
                className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bone text-xl text-espresso shadow"
                aria-hidden="true"
              >
                ↔
              </span>
            </div>
            <input
              className="absolute inset-0 m-0 h-full w-full cursor-ew-resize opacity-0"
              aria-label="Reveal the design render"
              aria-valuetext={position + "% render, " + (100 - position) + "% built"}
              type="range"
              min="0"
              max="100"
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-2 text-sm text-forest-deep">
            <span className={label}>Render</span>Slide to compare
            <span className={label}>Built</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function StudiesSection({ embedded = false }: { embedded?: boolean }) {
  return (
    <section id="studies" className={embedded ? "mt-14 border-t pt-12" : wrap + " py-20 md:py-28"}>
      <h2 className={display + " mb-10"}>
        Visualisation <span className="font-medium">studies</span>
      </h2>
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
        {studies.map((item) => (
          <Card key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}

export function AboutSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <div
      id="about"
      className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:gap-24"
    >
      <img
        src="/images/preview/vishnu.webp"
        alt="Vishnu Ahir, founder of VR ArchiTechs"
        width={900}
        height={1200}
        className="aspect-[4/5] w-full max-w-lg object-cover"
        loading="lazy"
      />
      <div className="max-w-xl">
        <p className={label + " mb-5 text-forest-deep"}>The studio</p>
        <Heading className={display}>
          Vishnu <span className="font-medium">Ahir</span>
        </Heading>
        <p className="mt-7 font-serif text-xl leading-relaxed italic">
          I’m a civil engineer and designer based in Gandhinagar, Gujarat.
        </p>
        <p className="mt-5 text-lg leading-relaxed">
          When I draw a room, I think about where the beam will sit, how daylight will reach the far
          wall and where a family will gather at the end of the day.
        </p>
        <p className="mt-5 text-lg leading-relaxed">
          At VR ArchiTechs, I work with homeowners, architects and design studios on residential
          plans, structural details, interiors and architectural visualisations.
        </p>
        <Link to="/contact" className={action + " mt-8"}>
          Work with me <ArrowUpRight size={17} />
        </Link>
      </div>
    </div>
  );
}
export function StudioSection() {
  return (
    <section className="bg-linen">
      <div className={wrap + " py-20 md:py-28"}>
        <AboutSection />
      </div>
    </section>
  );
}
