import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { FadeInBlock, PageTransition } from '../components/FadeIn';
import { NavigateOptions, PageId, ServiceTrackId } from '../types';

interface ServicesPageProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

const SERVICES: {
  id: ServiceTrackId;
  number: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  capacity: string;
}[] = [
  {
    id: 'private-screening',
    number: '01.',
    title: 'Private IMAX & Dolby Cinema Buyouts',
    category: 'Theatrical Exhibition',
    summary:
      'Host private premieres, team screenings, or collector engagements inside dual-laser IMAX and Dolby Atmos auditoriums with dedicated projection calibration.',
    deliverables: [
      'Full 1.43:1 or 1.90:1 laser-calibrated theatrical presentation',
      '64-channel Dolby Atmos theatrical sound calibration check',
      'Custom lobby welcome signage and timed doors-open scheduling',
    ],
    capacity: '40 to 420 guests per auditorium',
  },
  {
    id: 'brand-partnership',
    number: '02.',
    title: 'Brand & Experiential Installations',
    category: 'Creative Partnerships',
    summary:
      'Collaborate with our exhibition team on architectural lobby monoliths, crimson lighting installations, and co-branded theatrical premiere activations.',
    deliverables: [
      'Custom site-specific steel and backlit crimson key-art monoliths',
      'Synchronized ambient soundscapes and motion-activated entrance cues',
      'Turnkey on-site technical direction and compliance sign-off',
    ],
    capacity: 'Single flagship venue or multi-city tour',
  },
  {
    id: 'exhibition-licensing',
    number: '03.',
    title: 'Archival Stills & Costume Exhibitions',
    category: 'Museum & Press Licensing',
    summary:
      'Curate verified physical cowl, armor, and prop displays alongside high-resolution 16-bit key-art prints for museums, galleries, and editorial features.',
    deliverables: [
      'Authenticated batsuit armor and practical prop display cases',
      'Press-grade archival key art and anamorphic behind-the-scenes plates',
      'Dedicated conservation lighting specs and curatorial notes',
    ],
    capacity: '2-week to 12-week exhibition windows',
  },
  {
    id: 'vip-premiere',
    number: '04.',
    title: 'VIP Premiere & Press Screening Access',
    category: 'Accredited Guests',
    summary:
      'Priority reservation management for accredited critics, guild members, and VIP guests attending midnight theatrical previews and Q&A sessions.',
    deliverables: [
      'Reserved center-row acoustic sweet-spot seating allocation',
      'Digital pass verification and dedicated theater entry lane',
      'Commemorative numbered theatrical program edition',
    ],
    capacity: 'Individual or group press allocations',
  },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [selectedService, setSelectedService] = useState<ServiceTrackId>('private-screening');

  const activeService = SERVICES.find((s) => s.id === selectedService) ?? SERVICES[0];

  return (
    <PageTransition className="min-h-screen bg-transparent pt-16">
      {/* Header */}
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
          <FadeInBlock immediate>
            <p className="text-xs font-medium tracking-[0.14em] text-[#e04843] uppercase">
              Services &amp; Exhibitions
            </p>
            <h1 className="font-condensed mt-3 max-w-4xl text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] font-bold tracking-[0.02em] text-balance text-white uppercase">
              Theatrical Screenings, Installations &amp; Archival Access
            </h1>
            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-zinc-200">
              Every screening and physical exhibition is engineered to match the exact contrast,
              acoustic pressure, and atmospheric precision of the feature presentation.
            </p>
          </FadeInBlock>
        </div>
      </section>

      {/* Interactive Service Selector + Detail Panel */}
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <FadeInBlock className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Selector List */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              {SERVICES.map((service) => {
                const isSelected = service.id === selectedService;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedService(service.id)}
                    className={`cursor-pointer rounded-lg border p-5 text-left backdrop-blur-md transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#e04843]/70 bg-[#b32320]/15'
                        : 'border-white/15 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#e04843] tabular-nums">
                        {service.number}
                      </span>
                      <span className="text-zinc-300">{service.category}</span>
                    </div>
                    <h2 className="font-condensed mt-2 text-2xl font-bold tracking-[0.02em] text-white uppercase">
                      {service.title}
                    </h2>
                  </button>
                );
              })}
            </div>

            {/* Right Active Service Details */}
            <div className="flex flex-col justify-between rounded-lg border border-white/15 bg-white/[0.03] p-8 backdrop-blur-md lg:col-span-7 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                  <span className="text-xs font-medium tracking-[0.1em] text-[#e04843] uppercase">
                    {activeService.category}
                  </span>
                  <span className="text-xs text-zinc-300 tabular-nums">
                    {activeService.capacity}
                  </span>
                </div>

                <h3 className="font-condensed mt-6 text-3xl font-bold tracking-[0.02em] text-white uppercase sm:text-4xl">
                  {activeService.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-zinc-200">
                  {activeService.summary}
                </p>

                <div className="mt-8">
                  <p className="text-xs font-medium tracking-[0.1em] text-zinc-300 uppercase">
                    Included Deliverables
                  </p>
                  <ul className="mt-4 space-y-3">
                    {activeService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-zinc-100">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e04843]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <span className="text-xs text-zinc-300">
                  Direct booking and technical scheduling available
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('get-started', { preselectedTrack: activeService.id })
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#e04843]/45 bg-[#b32320]/70 px-6 py-3 text-sm font-medium whitespace-nowrap text-white backdrop-blur-md transition-colors hover:bg-[#cc2925]/85"
                >
                  <span>Get Started with This Service</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </FadeInBlock>
        </div>
      </section>

      {/* Bottom Capabilities Grid */}
      <section className="bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <FadeInBlock>
            <h2 className="font-condensed text-3xl font-bold tracking-[0.02em] text-white uppercase">
              Exhibition Standards
            </h2>
          </FadeInBlock>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                label: 'Projection Brightness',
                stat: '14 fL / 31 fL HDR',
                desc: 'Calibrated to preserve shadow detail inside dark Gotham interiors without crushing blacks.',
              },
              {
                label: 'Dynamic Headroom',
                stat: '105 dB Peak SPL',
                desc: 'Full-range low-frequency clarity for rain atmospheres, Batmobile ignition, and brass swells.',
              },
              {
                label: 'Turnaround Window',
                stat: '48 Hours',
                desc: 'Dedicated exhibition coordinator confirmation after submitting your Get Started request.',
              },
            ].map((item, idx) => (
              <FadeInBlock
                key={item.label}
                delay={idx * 0.08}
                className="rounded-lg border border-white/15 bg-white/[0.03] p-6 backdrop-blur-md"
              >
                <p className="text-xs text-zinc-300">{item.label}</p>
                <p className="font-condensed mt-2 text-3xl font-bold text-white tabular-nums">
                  {item.stat}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.desc}</p>
              </FadeInBlock>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
