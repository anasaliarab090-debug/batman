import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-black/20 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 px-6 py-12 md:flex-row md:items-center lg:px-10">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-condensed cursor-pointer text-xl font-bold tracking-[0.08em] text-white uppercase transition-opacity hover:opacity-80"
          >
            THE BATMAN
          </button>
          <p className="mt-2 text-sm text-zinc-400">
            The Vigilante of Gotham · Theatrical Showcase &amp; Experience Portal
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-400"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer transition-colors hover:text-white"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="cursor-pointer transition-colors hover:text-white"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="cursor-pointer transition-colors hover:text-white"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate('vision')}
            className="cursor-pointer transition-colors hover:text-white"
          >
            Vision
          </button>
          <button
            type="button"
            onClick={() => onNavigate('get-started')}
            className="cursor-pointer font-medium text-[#e04843] transition-colors hover:text-[#f06460]"
          >
            Get Started
          </button>
        </nav>

        <p className="text-xs text-zinc-500">
          © 2026 Gotham Theatrical Division. Only in Theaters.
        </p>
      </div>
    </footer>
  );
}
