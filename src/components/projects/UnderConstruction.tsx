import Link from "next/link";
import { ArrowLeft, MapPin, Phone } from "lucide-react";
import { projects, STATUS } from "@/config/projects";
import { site } from "@/config/site";
import { coverPhoto } from "@/lib/projectPhotos";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { T } from "@/lib/i18n/T";
import "./projects.css";

// Shown at /projects (and the project pages) while PROJECTS_LIVE is false in
// src/config/projects.ts. A zip line draws itself and a rider rides it on a loop.
const totalKm = projects.reduce((s, p) => s + p.lengthM * p.lines, 0) / 1000;
const CABLE = "M140 96 Q520 214 900 262";

export function UnderConstruction() {
  const bg = coverPhoto("decan-zipline") ?? coverPhoto("theth-zipline");
  return (
    <section className="pr pr-uc" aria-labelledby="uc-title">
      {bg && (
        <div className="pr-uc-bg" aria-hidden="true" style={{ backgroundImage: `url("${bg.small}")` }} />
      )}
      <div className="pr-uc-grid" aria-hidden="true" />

      <Container className="relative z-[1] grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Link href="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-white/60 hover:text-white">
            <ArrowLeft aria-hidden className="size-3.5" />
            <T sq="Ballina" en="Home" />
          </Link>
          <p className="pr-kick mt-8">
            <T sq="Projektet" en="Projects" />
          </p>
          <h1 id="uc-title" className="mt-4 font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-[0.95]">
            <T sq="Kjo faqe po ndërtohet." en="This page is under construction." />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            <T
              sq="Së shpejti këtu: zipline-at që IDE Cert ka projektuar dhe ndërtuar në Shqipëri dhe Kosovë, me foto, vizatime teknike dhe të dhënat e plota të secilit projekt."
              en="Coming soon: the zip lines IDE Cert has designed and built in Albania and Kosovo, with photos, technical drawings and the full data for each project."
            />
          </p>

          <div className="mt-8 max-w-xl">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
              <span><T sq="Në punim" en="In progress" /></span>
              <span><T sq="Së shpejti" en="Coming soon" /></span>
            </div>
            <div className="pr-uc-bar mt-2" aria-hidden="true"><i /></div>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {projects.map((p) => (
              <li key={p.slug} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-sm">
                <MapPin aria-hidden className="size-3.5 text-brand" />
                {p.name}
                <span className={p.status === "built" ? "rounded-full bg-brand-strong px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em]" : "rounded-full border border-white/25 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-white/75"}>
                  <T sq={STATUS[p.status].sq} en={STATUS[p.status].en} />
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact">
              <T sq="Na kontaktoni për projektin tuaj" en="Talk to us about your project" />
            </ButtonLink>
            <ButtonLink href={site.phones[0].href} variant="outline-light">
              <Phone aria-hidden className="size-4" />
              {site.phones[0].display}
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6">
          <svg className="pr-uc-art" viewBox="0 0 1000 400" role="img" aria-label="Zip line">
            <defs>
              <linearGradient id="uc-fade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#000" />
                <stop offset="0.08" stopColor="#fff" />
                <stop offset="0.92" stopColor="#fff" />
                <stop offset="1" stopColor="#000" />
              </linearGradient>
              <mask id="uc-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="400">
                <rect width="1000" height="400" fill="url(#uc-fade)" />
              </mask>
            </defs>
            <g mask="url(#uc-mask)">
              <path className="pr-uc-ridge-fill" d="M0 300L90 250L170 270L260 205L350 250L430 220L520 280L610 240L700 290L790 255L880 300L1000 270V400H0Z" />
              <path className="pr-uc-ridge" d="M0 300L90 250L170 270L260 205L350 250L430 220L520 280L610 240L700 290L790 255L880 300L1000 270" />
              <path className="pr-uc-ground-fill" d="M0 360L60 330L120 300L180 318L260 350L380 372L520 380L660 360L780 330L880 300L960 296L1000 306V400H0Z" />
              <path className="pr-uc-ground" d="M0 360L60 330L120 300L180 318L260 350L380 372L520 380L660 360L780 330L880 300L960 296L1000 306" />
            </g>
            <g className="pr-uc-st">
              <path d="M122 318L132 104M158 318L148 104M126 260L154 232L128 204L152 176L130 148L150 120" />
              <path d="M106 98H176M106 98V80M176 98V80M106 88H176M140 96V70" />
              <path d="M900 262V300M884 300L900 276L916 300M880 268H940M940 268V250" />
            </g>
            <path className="pr-uc-cable-dim" d={CABLE} />
            <path className="pr-uc-cable" d={CABLE} pathLength={1} />
            <g className="pr-uc-rider">
              <g>
                <rect x="-9" y="-6" width="18" height="9" rx="2" className="pr-uc-trolley" />
                <path d="M0 3V20M-4 20h8" />
                <circle cx="1" cy="27" r="6" />
                <path d="M1 33L-3 49L8 56M-1 39L9 37" />
              </g>
              <animateMotion dur="4.2s" repeatCount="indefinite" path={CABLE} keyPoints="0;0;1;1" keyTimes="0;0.12;0.82;1" calcMode="spline" keySplines="0 0 1 1;0.45 0 0.55 1;0 0 1 1" />
            </g>
            <g className="pr-uc-dim">
              <path d="M140 40H900M140 32V48M900 32V48" />
              <text x="520" y="26" textAnchor="middle">{totalKm.toFixed(1)} KM</text>
            </g>
          </svg>
          <dl className="pr-stats mt-6 border-t border-white/15 pt-5 text-white">
            <div>
              <dt><T sq="Projekte" en="Projects" /></dt>
              <dd>{projects.length}</dd>
            </div>
            <div>
              <dt><T sq="Kabllo e projektuar" en="Cable designed" /></dt>
              <dd>{totalKm.toFixed(1)} km</dd>
            </div>
            <div>
              <dt><T sq="Vende" en="Countries" /></dt>
              <dd>2</dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
