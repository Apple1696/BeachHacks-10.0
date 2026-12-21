
import { Button } from '@/components/ui/button'
import Cloud from '@/assets/Cloud.png'
import Crab from '@/assets/Crab.png'
import Pyramid from '@/assets/Pyramid.png'

function Landing() {
  return (
    <main
      id="home"
      className="relative isolate min-h-svh overflow-hidden bg-sky text-foreground"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-0 left-0 h-48 w-[8.2rem] overflow-hidden">
          <img
            src={Cloud}
            alt=""
            className="absolute -top-[7.3rem] -left-[1.8rem] max-w-none w-[23.4375rem]"
          />
        </div>
        <div className="absolute top-0 left-[47%] h-36 w-[25rem] overflow-hidden">
          <img
            src={Cloud}
            alt=""
            className="absolute -top-8 left-0 max-w-none w-[43.75rem]"
          />
        </div>
        <div className="absolute top-[8svh] right-0 h-24 w-[12.5rem] overflow-hidden">
          <img
            src={Cloud}
            alt=""
            className="absolute -top-[5.625rem] -left-[17.625rem] max-w-none w-[31.25rem]"
          />
        </div>
        <img
          src={Pyramid}
          alt=""
          className="absolute top-[46.297svh] left-[12.2583%] h-[25.5465svh] w-[21vw]"
        />
      </div>

      <section className="absolute inset-x-0 top-[29.1svh] z-20 mx-auto flex max-w-5xl flex-col items-center px-6 text-center sm:px-10">
        <h1 className="mx-auto flex h-[115px] w-[min(847px,calc(100vw-3rem))] items-center justify-center whitespace-nowrap font-pixelify text-[clamp(2rem,6.67vw,6rem)] leading-none font-normal tracking-[0.07em]  text-title-fill [-webkit-text-stroke:5px_var(--color-title-outline)] [paint-order:stroke_fill] [filter:drop-shadow(6px_5px_4px_var(--color-title-shadow))]">
          BeachHacks 10.0
        </h1>
        <div className="mt-[18px] flex h-[82px] w-[min(518px,calc(100vw-3rem))] flex-col items-center justify-center gap-2 whitespace-nowrap font-silkscreen text-[clamp(1rem,2.2222vw,2rem)] leading-none font-normal tracking-[-0.07em] text-center text-ocean-depth capitalize [filter:drop-shadow(2px_2px_1.7px_var(--color-date-shadow))]">
          <p>march 21-22, 2027</p>
          <p>the pointe - CSU long beach</p>
        </div>
      </section>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
        <svg
          className="absolute top-[61.0303svh] left-[-9.9042vw] h-[38.9699svh] w-[117.7083vw]"
          viewBox="0 38 1440 462"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="upper-ocean-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-ocean-surface)" />
              <stop offset="100%" stopColor="var(--color-ocean-depth)" />
            </linearGradient>
          </defs>
          <path
            d="M0 44 C145 18 250 100 410 77 C565 55 690 35 835 65 C1005 101 1090 88 1220 60 C1315 40 1385 42 1440 58 L1440 500 L0 500 Z"
            fill="url(#upper-ocean-gradient)"
          />
        </svg>
        <svg
          className="absolute top-[67.3486svh] left-[-9.9042vw] h-[32.6517svh] w-[117.7083vw]"
          viewBox="0 167 1440 333"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="lower-ocean-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-ocean-surface)" />
              <stop offset="100%" stopColor="var(--color-ocean-foam)" />
            </linearGradient>
          </defs>
          <path
            d="M0 202 C140 207 245 260 360 229 C490 194 548 167 685 185 C820 204 908 230 1043 202 C1190 171 1282 151 1440 186 L1440 500 L0 500 Z"
            fill="url(#lower-ocean-gradient)"
          />
        </svg>
      </div>

      <img
        src={Crab}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[68.9svh] left-[70.25%] z-20 aspect-square w-[clamp(2.5rem,4.2234vw,3.801rem)] [filter:drop-shadow(2px_2px_1.7px_#06427340)]"
      />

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

      <div className="absolute top-[77.3262svh] left-[23.3076%] z-20 h-[9.7656svh] w-[51.2843vw]">
        <Button
          type="button"
          className="h-full min-h-0 w-full max-w-none border-[6px] border-[#53C2D2] bg-ocean-depth hover:bg-ocean-depth"
        >
          <span
            aria-hidden="true"
            className="size-0 border-x-[0.55rem] border-t-[0.9rem] border-x-transparent border-t-current"
          />
          <span className="font-pixelify text-[48px] leading-none font-normal tracking-[0.07em] lowercase text-title-fill [-webkit-text-stroke:4px_var(--color-title-outline)] [paint-order:stroke_fill]">
            dive in
          </span>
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
