
import { Button } from '@/components/ui/button'

function Landing() {
  return (
    <main
      id="home"
      className="relative isolate min-h-svh overflow-hidden bg-background text-foreground"
    >
      <section className="relative z-10 mx-auto flex min-h-[62svh] max-w-5xl flex-col items-center justify-center px-6 pt-16 text-center sm:px-10">
        <h1 className="font-mono text-[clamp(1.7rem,8.5vw,5.25rem)] leading-[0.95] font-black tracking-[-0.075em] text-white [text-shadow:3px_3px_0_#064273,6px_6px_0_#064273,8px_9px_0_#7FCDFF]">
          beachhacks 10.0
        </h1>
        <div className="mt-8 space-y-2 font-mono text-sm font-bold tracking-[0.14em] text-ocean-depth sm:text-lg">
          <p>MARCH 21–22, 2027</p>
          <p>THE POINTE · CSU LONG BEACH</p>
        </div>
      </section>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46svh]"
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="upper-ocean-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-ocean-surface)" />
              <stop offset="100%" stopColor="var(--color-ocean-depth)" />
            </linearGradient>
            <linearGradient id="lower-ocean-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-ocean-surface)" />
              <stop offset="100%" stopColor="var(--color-ocean-foam)" />
            </linearGradient>
          </defs>
          <path
            d="M0 44 C145 18 250 100 410 77 C565 55 690 35 835 65 C1005 101 1090 88 1220 60 C1315 40 1385 42 1440 58 L1440 500 L0 500 Z"
            fill="url(#upper-ocean-gradient)"
          />
          <path
            d="M0 202 C140 207 245 260 360 229 C490 194 548 167 685 185 C820 204 908 230 1043 202 C1190 171 1282 151 1440 186 L1440 500 L0 500 Z"
            fill="url(#lower-ocean-gradient)"
          />
        </svg>
      </div>

      <aside
        aria-label="Page navigation"
        className="absolute top-7 right-5 bottom-8 z-20 hidden w-16 justify-center md:flex"
      >
        <span className="absolute top-0 right-0 font-mono text-[10px] tracking-wider text-ocean-depth">
          home
        </span>
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 bottom-0 flex w-4 flex-col justify-between border-r-2 border-ocean-depth"
        >
          {Array.from({ length: 10 }, (_, index) => (
            <span
              key={index}
              className="h-px w-4 translate-y-1/2 bg-ocean-depth"
            />
          ))}
        </div>
      </aside>

      <div className="absolute inset-x-6 bottom-[11svh] z-10 flex justify-center">
        <Button type="button" className="min-h-16 w-full max-w-xl">
          <span
            aria-hidden="true"
            className="size-0 border-x-[0.55rem] border-t-[0.9rem] border-x-transparent border-t-current"
          />
          <span>dive in</span>
          <span
            aria-hidden="true"
            className="size-0 border-x-[0.55rem] border-t-[0.9rem] border-x-transparent border-t-current"
          />
        </Button>
      </div>
    </main>
  )
}

export default Landing
