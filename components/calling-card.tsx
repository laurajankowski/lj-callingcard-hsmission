import { Mail } from 'lucide-react'

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function CallingCard() {
  return (
    <main className="animate-rise flex w-full max-w-[680px] flex-col gap-7 rounded-[28px] bg-card p-5 text-card-foreground shadow-[0_24px_60px_-28px_color-mix(in_oklab,var(--primary)_35%,transparent)] sm:flex-row sm:items-stretch sm:gap-9 sm:p-[22px]">
      <div
        aria-hidden="true"
        className="animate-rise relative flex h-[200px] shrink-0 items-end justify-center overflow-hidden rounded-[999px_999px_18px_18px] bg-primary pb-[22px] [animation-delay:.1s] sm:h-auto sm:min-h-[300px] sm:w-[200px]"
      >
        <span className="absolute inset-x-3.5 top-3.5 bottom-0 rounded-[999px_999px_0_0] border border-b-0 border-primary-foreground/40" />
        <span className="font-serif text-7xl leading-none font-light tracking-[-0.04em] text-primary-foreground italic [font-variation-settings:'SOFT'_100]">
          LJ
        </span>
      </div>

      <div className="flex flex-col gap-[22px] px-3 pb-4 sm:justify-center sm:py-5 sm:pr-5 sm:pl-0">
        <header className="animate-rise [animation-delay:.2s]">
          <p className="font-serif text-lg text-primary italic [font-variation-settings:'SOFT'_100]">
            Hello, I&rsquo;m
          </p>
          <h1 className="mt-0.5 font-serif text-[clamp(36px,7vw,48px)] leading-[1.02] font-normal tracking-[-0.02em] text-balance [font-variation-settings:'SOFT'_100]">
            Laura Jankowski
          </h1>
          <p className="mt-3 text-sm font-medium tracking-[0.08em] text-primary uppercase">
            Senior CSM, Strategic Partnerships at Gem
          </p>
        </header>

        <p className="animate-rise max-w-[38ch] text-base leading-relaxed text-pretty opacity-[.82] [animation-delay:.3s]">
          Guiding enterprise teams through AI recruiting workflows, executive alignment, and churn prevention.
        </p>

        <nav aria-label="Contact" className="animate-rise flex flex-wrap gap-2.5 [animation-delay:.4s]">
          <a
            href="mailto:laura.ferraro32@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-[18px] py-[11px] text-sm font-medium break-all text-primary-foreground transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary"
          >
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            laura.ferraro32@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/laura-ferraro-jankowski"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary px-[18px] py-[11px] text-sm font-medium text-primary transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary"
          >
            <LinkedInIcon />
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </div>
    </main>
  )
}
