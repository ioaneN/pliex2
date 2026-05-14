import Link from 'next/link';

/**
 * Top navigation bar with the PlieX wordmark and a single nav link.
 * Renders a transparent header that floats over the page background.
 *
 * @returns {JSX.Element}
 */
export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5"
        aria-label="Primary"
      >
        <Link
          href="/"
          className="group inline-flex items-baseline gap-0.5"
          aria-label="PlieX home"
        >
          <span className="font-display text-2xl font-semibold text-dark-text transition-opacity group-hover:opacity-80">
            Plie
          </span>
          <span className="gradient-text font-display text-2xl font-semibold italic transition-opacity group-hover:opacity-80">
            X
          </span>
        </Link>

        <Link
          href="/generate"
          className="text-sm font-medium text-muted-text transition-colors hover:text-pink-brand"
        >
          Generate
        </Link>
      </nav>
    </header>
  );
}
