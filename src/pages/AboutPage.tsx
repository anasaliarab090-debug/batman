import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FadeInBlock, PageTransition } from '../components/FadeIn';
import { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

type DossierFilter = 'all' | 'allies' | 'adversaries';

const CRAFT_PILLARS = [
  {
    number: '01.',
    title: 'Grounded Year-Two Detective Tone',
    description:
      'Set during Bruce Wayne’s second year wearing the cowl, the story prioritizes forensic observation, hand-written ciphers, and moral reckoning over polished superhero spectacle.',
  },
  {
    number: '02.',
    title: 'Practical Gotham World-Building',
    description:
      'Rain-drenched brick alleyways, vaulted stone interiors, and bespoke welded steel props anchor every scene in physical gravity rather than weightless digital replacements.',
  },
  {
    number: '03.',
    title: 'Anamorphic Shadow & Crimson Contrast',
    description:
      'Custom detuned lenses turn sodium-vapor streetlights and emergency flares into streaks of amber and deep red slicing through dense obsidian shadows.',
  },
];

const DOSSIER_ENTRIES: {
  name: string;
  role: string;
  affiliation: Exclude<DossierFilter, 'all'>;
  district: string;
  summary: string;
}[] = [
  {
    name: 'Bruce Wayne / The Batman',
    role: 'Vigilante & Forensic Investigator',
    affiliation: 'allies',
    district: 'Wayne Tower · Downtown Gotham',
    summary:
      'Driven by two years of nocturnal patrol, learning that fear alone cannot heal a fractured city without becoming a symbol of hope.',
  },
  {
    name: 'Lt. James Gordon',
    role: 'Gotham City Police Department',
    affiliation: 'allies',
    district: 'GCPD Central Precinct',
    summary:
      'One of the few uncorrupted voices inside the department, partnering covertly at crime scenes to decode clues left in plain sight.',
  },
  {
    name: 'Selina Kyle',
    role: 'Infiltrator & Street Operative',
    affiliation: 'allies',
    district: 'East End · Iceberg District',
    summary:
      'Navigates the city’s underground clubs and rooftop corridors with razor-sharp instincts and a fiercely personal stake in the truth.',
  },
  {
    name: 'Alfred Pennyworth',
    role: 'Strategic Advisor & Tactician',
    affiliation: 'allies',
    district: 'Wayne Manor Archive',
    summary:
      'Former intelligence operative guiding Bruce’s cipher analysis, suit maintenance, and legacy stewardship.',
  },
  {
    name: 'Edward Nashton',
    role: 'Forensic Architect of Riddles',
    affiliation: 'adversaries',
    district: 'North Gotham Canal',
    summary:
      'Exposes decades of institutional rot through meticulous puzzle trails, targeted blackouts, and encrypted broadcasts.',
  },
  {
    name: 'Oswald Cobblepot',
    role: 'Iceberg Lounge Proprietor',
    affiliation: 'adversaries',
    district: 'Midtown Harbor',
    summary:
      'Operates at the crossroads of Gotham’s underworld logistics, smuggling routes, and corrupt municipal power brokers.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [filter, setFilter] = useState<DossierFilter>('all');

  const visibleEntries =
    filter === 'all'
      ? DOSSIER_ENTRIES
      : DOSSIER_ENTRIES.filter((entry) => entry.affiliation === filter);

  return (
    <PageTransition className="min-h-screen bg-transparent pt-16">
      {/* Page Hero Header */}
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
          <FadeInBlock immediate>
            <p className="text-xs font-medium tracking-[0.14em] text-[#e04843] uppercase">
              About the Project
            </p>
            <h1 className="font-condensed mt-3 max-w-4xl text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] font-bold tracking-[0.02em] text-balance text-white uppercase">
              Forged in Rain, Analog Craft &amp; Psychological Tension
            </h1>
            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-zinc-200">
              The Batman chronicles the transformation of a relentless vigilante into Gotham’s
              detective conscience. Every creative choice—from stitched leather gauntlets to the
              reverb of footsteps inside flooded concrete halls—serves immersion.
            </p>
          </FadeInBlock>

          <FadeInBlock
            immediate
            delay={0.1}
            className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-3"
          >
            <div>
              <p className="font-condensed text-3xl font-bold text-white tabular-nums">176 MIN</p>
              <p className="mt-1 text-sm text-zinc-300">Uninterrupted neo-noir runtime</p>
            </div>
            <div>
              <p className="font-condensed text-3xl font-bold text-white tabular-nums">1.43 : 1</p>
              <p className="mt-1 text-sm text-zinc-300">Expanded theatrical IMAX framing</p>
            </div>
            <div>
              <p className="font-condensed text-3xl font-bold text-white tabular-nums">100%</p>
              <p className="mt-1 text-sm text-zinc-300">Practical cowl, batmobile &amp; weather rigs</p>
            </div>
          </FadeInBlock>
        </div>
      </section>

      {/* Production Pillars */}
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <FadeInBlock>
            <h2 className="font-condensed text-3xl font-bold tracking-[0.02em] text-white uppercase sm:text-4xl">
              Production Foundations
            </h2>
          </FadeInBlock>

          <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
            {CRAFT_PILLARS.map((pillar, idx) => (
              <FadeInBlock
                key={pillar.number}
                delay={idx * 0.08}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="font-condensed text-xl font-bold text-[#e04843] tabular-nums md:col-span-2">
                  {pillar.number}
                </span>
                <h3 className="text-xl font-semibold text-white md:col-span-4">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-200 md:col-span-6">
                  {pillar.description}
                </p>
              </FadeInBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Character Dossier */}
      <section className="bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <FadeInBlock className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#e04843] uppercase">
                Gotham Dossier
              </p>
              <h2 className="font-condensed mt-2 text-3xl font-bold tracking-[0.02em] text-white uppercase sm:text-4xl">
                Key Figures &amp; Allegiances
              </h2>
            </div>

            {/* Interactive Filter Tabs (Translucent) */}
            <div className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.03] p-1 backdrop-blur-md">
              {(
                [
                  { id: 'all', label: 'All Figures' },
                  { id: 'allies', label: 'Allies' },
                  { id: 'adversaries', label: 'Adversaries' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                    filter === tab.id
                      ? 'bg-[#b32320]/80 text-white'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </FadeInBlock>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleEntries.map((entry, idx) => (
              <FadeInBlock
                key={entry.name}
                delay={idx * 0.06}
                className="flex flex-col justify-between rounded-lg border border-white/15 bg-white/[0.03] p-6 backdrop-blur-md"
              >
                <div>
                  <p className="text-xs text-zinc-300">
                    <span>{entry.role}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{entry.district}</span>
                  </p>
                  <h3 className="font-condensed mt-3 text-2xl font-bold tracking-[0.02em] text-white uppercase">
                    {entry.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-200">{entry.summary}</p>
                </div>
                <p className="mt-6 text-xs font-medium tracking-[0.08em] text-[#e04843] uppercase">
                  {entry.affiliation === 'allies' ? 'Gotham Ally' : 'Case Target'}
                </p>
              </FadeInBlock>
            ))}
          </div>

          <FadeInBlock className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-10">
            <p className="text-sm text-zinc-200">
              Interested in private theatrical screenings or archival exhibition access?
            </p>
            <button
              type="button"
              onClick={() => onNavigate('get-started')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#e04843]/45 bg-[#b32320]/70 px-6 py-3 text-sm font-medium whitespace-nowrap text-white backdrop-blur-md transition-colors hover:bg-[#cc2925]/85"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </FadeInBlock>
        </div>
      </section>
    </PageTransition>
  );
}
