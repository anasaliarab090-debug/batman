import { useRef } from 'react';
import { ArrowRight, Film, Layers, Shield, Volume2 } from 'lucide-react';
import { FadeInBlock, PageTransition } from '../components/FadeIn';
import { BatmanHero } from '../components/BatmanHero';
import { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const TECH_SPECS = [
  {
    index: '01',
    label: 'Theatrical Format',
    value: '176 Minutes · IMAX 1.43:1 & Dolby Cinema',
    detail: 'Captured with custom detuned anamorphic lenses for deep obsidian shadows.',
  },
  {
    index: '02',
    label: 'Spatial Soundscape',
    value: 'Dolby Atmos · 64-Channel Mix',
    detail: 'Engineered around rain acoustics, analog bass engines, and orchestral motifs.',
  },
  {
    index: '03',
    label: 'Production Design',
    value: 'Practical Sets · Location Lighting',
    detail: 'Tactile armor, hand-machined cowl seams, and sodium-vapor street illumination.',
  },
  {
    index: '04',
    label: 'Global Exhibition',
    value: 'Worldwide IMAX & Private Screenings',
    detail: 'Curated exhibition packages available for private groups and brand partners.',
  },
];

const FEATURE_CARDS: {
  id: PageId;
  kicker: string;
  title: string;
  description: string;
  cta: string;
  icon: typeof Shield;
  span: string;
}[] = [
  {
    id: 'about',
    kicker: 'About the Production',
    title: 'Year Two in Gotham City',
    description:
      'Step inside a grounded detective noir where every clue is carved into concrete, paper, and shadow. Discover the story arc, character dossiers, and practical filmmaking behind the vigilante.',
    cta: 'Explore About',
    icon: Shield,
    span: 'lg:col-span-2',
  },
  {
    id: 'services',
    kicker: 'Theatrical & Brand Services',
    title: 'Private IMAX Buyouts & Installations',
    description:
      'From calibrated private theater bookings to physical exhibition monoliths and sound experiences.',
    cta: 'View Services',
    icon: Film,
    span: 'lg:col-span-1',
  },
  {
    id: 'vision',
    kicker: 'Creative Vision',
    title: 'Shadow Over Spectacle',
    description:
      'Explore the visual manifesto driving our cinematography, analog texture pipeline, and multi-chapter Gotham roadmap.',
    cta: 'Read Our Vision',
    icon: Layers,
    span: 'lg:col-span-1',
  },
  {
    id: 'get-started',
    kicker: 'Bookings & Inquiries',
    title: 'Reserve Screenings or Partner With Gotham Division',
    description:
      'Configure your format, select your exhibition track, and submit a direct booking or partnership request in under two minutes.',
    cta: 'Get Started',
    icon: Volume2,
    span: 'lg:col-span-2',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const detailsRef = useRef<HTMLDivElement | null>(null);

  const scrollToDetails = () => {
    detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PageTransition className="bg-transparent">
      <BatmanHero onNavigate={onNavigate} onScrollToDetails={scrollToDetails} />

      {/* Section 2: Theatrical Details & Technical Specifications */}
      <section
        ref={detailsRef}
        aria-labelledby="home-details-heading"
        className="border-t border-white/10 bg-transparent"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <FadeInBlock className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#e04843] uppercase">
                Theatrical Dossier
              </p>
              <h2
                id="home-details-heading"
                className="font-condensed mt-3 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-bold tracking-[0.02em] text-balance text-white uppercase"
              >
                A Neo-Noir Return to the Shadows of Gotham
              </h2>
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-zinc-200">
                Built on practical craft, relentless rain, and crimson restraint, The Batman strips
                superhero cinema down to a tense detective thriller. Every frame balances dark
                architectural scale with visceral sound and physical weight.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('get-started')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#e04843]/45 bg-[#b32320]/70 px-6 py-3 text-sm font-medium whitespace-nowrap text-white backdrop-blur-md transition-colors duration-150 hover:bg-[#cc2925]/85"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-medium whitespace-nowrap text-zinc-100 backdrop-blur-md transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <span>About the Film</span>
                </button>
              </div>
            </FadeInBlock>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {TECH_SPECS.map((spec, idx) => (
                <FadeInBlock
                  key={spec.index}
                  delay={idx * 0.08}
                  className="flex flex-col justify-between rounded-lg border border-white/15 bg-white/[0.03] p-6 backdrop-blur-md"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-300">
                      <span className="font-medium tracking-[0.08em] text-[#e04843] tabular-nums">
                        {spec.index}
                      </span>
                      <span>{spec.label}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white">{spec.value}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{spec.detail}</p>
                </FadeInBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Asymmetric Feature Bento Navigation */}
      <section className="border-t border-white/10 bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10">
          <FadeInBlock className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#e04843] uppercase">
                Explore the Experience
              </p>
              <h2 className="font-condensed mt-2 text-[clamp(2rem,3.4vw,3rem)] leading-[1.05] font-bold tracking-[0.02em] text-white uppercase">
                Story, Services &amp; Creative Vision
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-300">
              Navigate directly into the production archive, theatrical offerings, creative
              philosophy, or launch a custom screening request.
            </p>
          </FadeInBlock>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {FEATURE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <FadeInBlock key={card.id} delay={idx * 0.07} className={card.span}>
                  <button
                    type="button"
                    onClick={() => onNavigate(card.id)}
                    className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-lg border border-white/15 bg-white/[0.03] p-7 text-left backdrop-blur-md transition-colors duration-200 hover:border-[#e04843]/60 hover:bg-white/[0.06]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-zinc-300">{card.kicker}</span>
                        <Icon className="h-4 w-4 text-[#e04843]" />
                      </div>
                      <h3 className="font-condensed mt-4 text-2xl font-bold tracking-[0.02em] text-white uppercase sm:text-3xl">
                        {card.title}
                      </h3>
                      <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-zinc-200">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#e04843] transition-transform duration-200 group-hover:translate-x-1">
                      <span>{card.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </button>
                </FadeInBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Closing Conversion Strip */}
      <section className="border-t border-white/10 bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <FadeInBlock className="flex flex-col items-start justify-between gap-8 rounded-lg border border-white/15 bg-white/[0.03] p-8 backdrop-blur-md sm:p-12 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#e04843] uppercase">
                Now Accepting Requests
              </p>
              <h2 className="font-condensed mt-2 text-3xl font-bold tracking-[0.02em] text-white uppercase sm:text-4xl">
                Ready to Book a Screening or Exhibition?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-zinc-300">
                Select your format, venue size, and dates on our dedicated Get Started portal.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('get-started')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md border border-[#e04843]/45 bg-[#b32320]/70 px-7 py-3.5 text-sm font-medium whitespace-nowrap text-white backdrop-blur-md transition-colors duration-150 hover:bg-[#cc2925]/85"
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
