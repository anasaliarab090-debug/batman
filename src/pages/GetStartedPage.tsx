import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { FadeInBlock, PageTransition } from '../components/FadeIn';
import { PageId, ServiceTrackId } from '../types';

interface GetStartedPageProps {
  initialTrack?: ServiceTrackId;
  onNavigate: (page: PageId) => void;
}

const TRACK_OPTIONS: { id: ServiceTrackId; label: string; description: string }[] = [
  {
    id: 'private-screening',
    label: 'Private IMAX Screening',
    description: 'Reserve a full auditorium for private guests or corporate events.',
  },
  {
    id: 'brand-partnership',
    label: 'Brand & Installation Partner',
    description: 'Collaborate on physical monoliths or premiere activations.',
  },
  {
    id: 'exhibition-licensing',
    label: 'Archival & Exhibition Access',
    description: 'Request museum costume displays or press key-art kits.',
  },
  {
    id: 'vip-premiere',
    label: 'VIP Premiere Pass',
    description: 'Apply for accredited press or early midnight IMAX access.',
  },
];

const FORMAT_OPTIONS = ['IMAX 1.43:1 Dual Laser', 'Dolby Cinema Atmos', 'Standard 4K DCP'] as const;

export function GetStartedPage({ initialTrack, onNavigate }: GetStartedPageProps) {
  const [selectedTrack, setSelectedTrack] = useState<ServiceTrackId>(
    initialTrack ?? 'private-screening'
  );
  const [selectedFormat, setSelectedFormat] = useState<string>(FORMAT_OPTIONS[0]);
  const [guestCount, setGuestCount] = useState('120');
  const [preferredDate, setPreferredDate] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialTrack) {
      setSelectedTrack(initialTrack);
    }
  }, [initialTrack]);

  const activeTrackInfo = TRACK_OPTIONS.find((t) => t.id === selectedTrack) ?? TRACK_OPTIONS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedCity = city.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedCity.length < 2) {
      setErrorMsg('Please enter your city or venue location.');
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      const code = `GTM-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedRef(code);
    }, 350);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setCity('');
    setNotes('');
    setPreferredDate('');
    setErrorMsg('');
  };

  return (
    <PageTransition className="min-h-screen bg-transparent pt-16">
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24">
          <FadeInBlock immediate>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium tracking-[0.08em] text-zinc-300 uppercase transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </button>

            <p className="mt-6 text-xs font-medium tracking-[0.14em] text-[#e04843] uppercase">
              Get Started
            </p>
            <h1 className="font-condensed mt-2 max-w-3xl text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.98] font-bold tracking-[0.02em] text-balance text-white uppercase">
              Reserve Your Screening or Exhibition Track
            </h1>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-zinc-200">
              Configure your experience below and submit your request. Our theatrical coordination
              team responds with venue availability and technical specs within 48 hours.
            </p>
          </FadeInBlock>
        </div>
      </section>

      <section className="bg-transparent">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          {submittedRef ? (
            <FadeInBlock
              immediate
              className="mx-auto max-w-2xl rounded-lg border border-white/20 bg-white/[0.04] p-8 backdrop-blur-md sm:p-12"
            >
              <div className="flex items-center gap-3 text-[#e04843]">
                <CheckCircle2 className="h-6 w-6 shrink-0" />
                <span className="text-xs font-medium tracking-[0.12em] uppercase">
                  Request Confirmed
                </span>
              </div>

              <h2 className="font-condensed mt-4 text-3xl font-bold text-white uppercase sm:text-4xl">
                Your Gotham Request Is Logged
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                Thank you, <span className="font-medium text-white">{fullName}</span>. Confirmation
                details have been prepared for{' '}
                <span className="font-medium text-white">{email}</span>.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-b border-white/15 py-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-zinc-300">Reference Code</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                    {submittedRef}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-300">Selected Track</p>
                  <p className="mt-1 text-sm font-medium text-white">{activeTrackInfo.label}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-300">Projection Format</p>
                  <p className="mt-1 text-sm font-medium text-white">{selectedFormat}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-300">City &amp; Estimated Guests</p>
                  <p className="mt-1 text-sm font-medium text-white tabular-nums">
                    {city} · {guestCount} guests
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer rounded-md border border-[#e04843]/45 bg-[#b32320]/70 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-[#cc2925]/85"
                >
                  Submit Another Request
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="cursor-pointer rounded-md border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-100 backdrop-blur-md transition-colors hover:border-white/35 hover:bg-white/[0.08]"
                >
                  Return Home
                </button>
              </div>
            </FadeInBlock>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Track & Format Configurator */}
              <FadeInBlock delay={0.05} className="space-y-8 lg:col-span-5">
                <div>
                  <h2 className="font-condensed text-2xl font-bold tracking-[0.02em] text-white uppercase">
                    01. Choose Experience Track
                  </h2>
                  <div className="mt-4 space-y-3">
                    {TRACK_OPTIONS.map((track) => {
                      const active = track.id === selectedTrack;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => setSelectedTrack(track.id)}
                          className={`w-full cursor-pointer rounded-lg border p-4 text-left backdrop-blur-md transition-colors duration-150 ${
                            active
                              ? 'border-[#e04843]/70 bg-[#b32320]/15'
                              : 'border-white/15 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]'
                          }`}
                        >
                          <p className="text-sm font-semibold text-white">{track.label}</p>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                            {track.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h2 className="font-condensed text-2xl font-bold tracking-[0.02em] text-white uppercase">
                    02. Select Format
                  </h2>
                  <div className="mt-4 flex flex-col gap-2">
                    {FORMAT_OPTIONS.map((fmt) => {
                      const active = fmt === selectedFormat;
                      return (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setSelectedFormat(fmt)}
                          className={`cursor-pointer rounded-md border px-4 py-3 text-left text-sm font-medium backdrop-blur-md transition-colors duration-150 ${
                            active
                              ? 'border-[#e04843]/70 bg-[#b32320]/15 text-white'
                              : 'border-white/15 bg-white/[0.03] text-zinc-200 hover:border-white/30 hover:bg-white/[0.06]'
                          }`}
                        >
                          {fmt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </FadeInBlock>

              {/* Right Column: Validated Request Form */}
              <FadeInBlock delay={0.12} className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-lg border border-white/15 bg-white/[0.03] p-6 backdrop-blur-md sm:p-10"
                >
                  <div className="border-b border-white/10 pb-5">
                    <h2 className="font-condensed text-2xl font-bold tracking-[0.02em] text-white uppercase sm:text-3xl">
                      03. Contact &amp; Scheduling Details
                    </h2>
                    <p className="mt-1 text-xs text-zinc-300">
                      Selected: {activeTrackInfo.label} · {selectedFormat}
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="mt-6 rounded-md border border-[#e04843]/60 bg-[#b32320]/20 px-4 py-3 text-sm text-[#ffd2d0] backdrop-blur-sm"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gs-name"
                        className="block text-xs font-medium text-zinc-200"
                      >
                        Full Name
                      </label>
                      <input
                        id="gs-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Bruce Wayne"
                        className="mt-2 w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white backdrop-blur-sm placeholder:text-zinc-400 focus:border-[#e04843] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gs-email"
                        className="block text-xs font-medium text-zinc-200"
                      >
                        Email Address
                      </label>
                      <input
                        id="gs-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="mt-2 w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white backdrop-blur-sm placeholder:text-zinc-400 focus:border-[#e04843] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gs-city"
                        className="block text-xs font-medium text-zinc-200"
                      >
                        City / Venue Region
                      </label>
                      <input
                        id="gs-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="New York, London, Chicago..."
                        className="mt-2 w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white backdrop-blur-sm placeholder:text-zinc-400 focus:border-[#e04843] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gs-guests"
                        className="block text-xs font-medium text-zinc-200"
                      >
                        Estimated Guest Count
                      </label>
                      <select
                        id="gs-guests"
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="mt-2 w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white tabular-nums backdrop-blur-sm focus:border-[#e04843] focus:outline-none"
                      >
                        <option value="25" className="bg-zinc-950 text-white">
                          Up to 25 guests
                        </option>
                        <option value="60" className="bg-zinc-950 text-white">
                          26 – 60 guests
                        </option>
                        <option value="120" className="bg-zinc-950 text-white">
                          61 – 120 guests
                        </option>
                        <option value="250" className="bg-zinc-950 text-white">
                          121 – 250 guests
                        </option>
                        <option value="420" className="bg-zinc-950 text-white">
                          Full IMAX Auditorium (400+)
                        </option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="gs-date"
                        className="block text-xs font-medium text-zinc-200"
                      >
                        Preferred Date (Optional)
                      </label>
                      <input
                        id="gs-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-2 w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white backdrop-blur-sm focus:border-[#e04843] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="gs-notes"
                        className="block text-xs font-medium text-zinc-200"
                      >
                        Technical or Exhibition Notes (Optional)
                      </label>
                      <textarea
                        id="gs-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share auditorium preferences, custom intro reel needs, or installation timeline..."
                        className="mt-2 w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white backdrop-blur-sm placeholder:text-zinc-400 focus:border-[#e04843] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <p className="text-xs text-zinc-300">
                      No payment charged now. Availability confirmed before booking.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="cursor-pointer rounded-md border border-[#e04843]/45 bg-[#b32320]/70 px-7 py-3 text-sm font-medium whitespace-nowrap text-white backdrop-blur-md transition-colors duration-150 hover:bg-[#cc2925]/85 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? 'Submitting Request...' : 'Submit Request'}
                    </button>
                  </div>
                </form>
              </FadeInBlock>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
