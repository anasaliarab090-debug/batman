import { ArrowRight } from 'lucide-react';
import { FadeInBlock, PageTransition } from '../components/FadeIn';
import { PageId } from '../types';

interface VisionPageProps {
  onNavigate: (page: PageId) => void;
}

const MANIFESTO_PRINCIPLES = [
  {
    index: '01.',
    title: 'Shadow Over Spectacle',
    body: 'Instead of flooding every frame with weightless digital fill light, shadows carry narrative weight. What remains unseen behind the rain and steam is just as deliberate as what stands in the spotlight.',
  },
  {
    index: '02.',
    title: 'Tactile Analog Imperfection',
    body: 'Scratched crimson ink, detuned anamorphic glass, weathered steel armor plates, and practical weather rigs give Gotham an authentic physical texture you can almost feel.',
  },
  {
    index: '03.',
    title: 'Discipline in Motion & Sound',
    body: 'Pacing favors deliberate camera push-ins, lingering silhouettes, and low-end acoustic tension—inviting audiences to lean into every clue rather than rush past it.',
  },
];

const ROADMAP_CHAPTERS = [
  {
    chapter: 'Chapter I',
    timeframe: 'Phase 01 · Theatrical Premiere',
    title: 'Only in Theaters & IMAX Engagement',
    detail:
      'Worldwide large-format release anchored by custom 1.43:1 framing, Dolby Atmos mastering, and midnight fan screenings.',
  },
  {
    chapter: 'Chapter II',
    timeframe: 'Phase 02 · Touring Exhibition',
    title: 'Gotham Practical Craft Showcase',
    detail:
      'Museum-grade traveling installations presenting original cowls, hand-etched key art, vehicle engineering, and sound-design booths.',
  },
  {
    chapter: 'Chapter III',
    timeframe: 'Phase 03 · Continuing Anthology',
    title: 'Expanding the Shadow Universe',
    detail:
      'Long-form theatrical chapters exploring Gotham’s underworld districts, forensic mysteries, and next-generation practical production craft.',
  },
];

export function VisionPage({ onNavigate }: VisionPageProps) {
  return (
    <PageTransition className="min-h-screen bg-transparent pt-16">
      {/* Vision Header */}
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
          <FadeInBlock immediate>
            <p className="text-xs font-medium tracking-[0.14em] text-[#e04843] uppercase">
              Creative Vision
            </p>
            <h1 className="font-condensed mt-3 max-w-4xl text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] font-bold tracking-[0.02em] text-balance text-white uppercase">
              Crafted for the Darkest Room in Town
            </h1>
            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-zinc-200">
              Our vision treats comic-book mythology with the rigor of classic 1970s neo-noir
              cinema: restrained palettes, relentless atmosphere, and an unwavering commitment to
              theatrical immersion.
            </p>
          </FadeInBlock>
        </div>
      </section>

      {/* Manifesto Principles */}
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <FadeInBlock>
            <h2 className="font-condensed text-3xl font-bold tracking-[0.02em] text-white uppercase sm:text-4xl">
              Visual &amp; Sonic Principles
            </h2>
          </FadeInBlock>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MANIFESTO_PRINCIPLES.map((item, idx) => (
              <FadeInBlock
                key={item.index}
                delay={idx * 0.08}
                className="rounded-lg border border-white/15 bg-white/[0.03] p-7 backdrop-blur-md"
              >
                <span className="font-condensed text-2xl font-bold text-[#e04843] tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-condensed mt-4 text-2xl font-bold tracking-[0.02em] text-white uppercase">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-200">{item.body}</p>
              </FadeInBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Chapter Roadmap */}
      <section className="bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <FadeInBlock className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#e04843] uppercase">
              Long-Term Roadmap
            </p>
            <h2 className="font-condensed mt-2 text-3xl font-bold tracking-[0.02em] text-white uppercase sm:text-4xl">
              From Opening Night to Global Exhibition
            </h2>
          </FadeInBlock>

          <div className="mt-12 space-y-5">
            {ROADMAP_CHAPTERS.map((step, idx) => (
              <FadeInBlock
                key={step.chapter}
                delay={idx * 0.08}
                className="grid grid-cols-1 gap-4 rounded-lg border border-white/15 bg-white/[0.03] p-7 backdrop-blur-md md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <p className="font-condensed text-2xl font-bold text-white uppercase">
                    {step.chapter}
                  </p>
                  <p className="mt-1 text-xs text-[#e04843]">{step.timeframe}</p>
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-zinc-200 md:col-span-5">{step.detail}</p>
              </FadeInBlock>
            ))}
          </div>

          <FadeInBlock className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-10">
            <div>
              <h3 className="font-condensed text-2xl font-bold text-white uppercase">
                Bring This Vision to Your Audience
              </h3>
              <p className="mt-1 text-sm text-zinc-300">
                Reserve a screening or propose an exhibition partnership on our Get Started page.
              </p>
            </div>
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
