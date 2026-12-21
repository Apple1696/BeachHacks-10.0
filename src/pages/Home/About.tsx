import Bubble from '@/assets/Bubble.png'
import BubbleSingle from '@/assets/Bubble Single.png'

function About() {
  return (
    <section id="about" className="relative min-h-svh bg-about">
      <img
        src={Bubble}
        alt=""
        aria-hidden="true"
        className="absolute top-[115.05px] left-[107.99px] h-[203.7762451171875px] w-[203.7762451171875px] rotate-[-16deg] object-cover object-left"
      />
      <section
        aria-label="About Bubble 1"
        className="absolute top-[133.18px] left-[812.24px] h-[199.7410888671875px] w-[203.7762451171875px]"
      >
        <img
          src={BubbleSingle}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-[1.15] object-cover [filter:drop-shadow(10px_10px_5px_var(--color-about-bubble-shadow))]"
        />
        <p className="absolute top-[65.37px] left-[0.81px] flex h-[51px] w-[202.16px] items-center justify-center font-pixelify text-[48px] leading-[51px] font-normal capitalize text-center text-about-bubble-text [-webkit-text-stroke:2px_var(--color-title-outline)] [paint-order:stroke_fill]">
          100+
        </p>
        <p className="absolute top-[100.65px] left-[0.81px] flex h-[51px] w-[202.1590576171875px] items-center justify-center font-pixelify text-[20px] leading-[51px] font-normal capitalize text-center text-about-bubble-text [-webkit-text-stroke:2px_var(--color-title-outline)] [paint-order:stroke_fill]">
          Hackers
        </p>
      </section>
      <section
        aria-label="About Bubble 2"
        className="absolute top-[226.18px] left-[1031px] h-[199.7410888671875px] w-[203.7762451171875px]"
      >
        <img
          src={BubbleSingle}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-[1.15] object-cover [filter:drop-shadow(10px_10px_5px_var(--color-about-bubble-shadow))]"
        />
        <p className="absolute top-[65.37px] left-[0.81px] flex h-[51px] w-[202.16px] items-center justify-center font-pixelify text-[48px] leading-[51px] font-normal capitalize text-center text-about-bubble-text [-webkit-text-stroke:2px_var(--color-title-outline)] [paint-order:stroke_fill]">
          Free
        </p>
        <p className="absolute top-[100.65px] left-[0.81px] flex h-[51px] w-[202.1590576171875px] items-center justify-center font-pixelify text-[20px] leading-[51px] font-normal capitalize text-center text-about-bubble-text [-webkit-text-stroke:2px_var(--color-title-outline)] [paint-order:stroke_fill]">
          To Attend
        </p>
      </section>
      <section
        aria-label="About Bubble 3"
        className="absolute top-[358.83px] left-[841px] h-[199.7410888671875px] w-[203.7762451171875px]"
      >
        <img
          src={BubbleSingle}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-[1.15] object-cover [filter:drop-shadow(10px_10px_5px_var(--color-about-bubble-shadow))]"
        />
        <p className="absolute top-[65.37px] left-[0.81px] flex h-[51px] w-[202.16px] items-center justify-center font-pixelify text-[48px] leading-[51px] font-normal capitalize text-center text-about-bubble-text [-webkit-text-stroke:2px_var(--color-title-outline)] [paint-order:stroke_fill]">
          24
        </p>
        <p className="absolute top-[100.65px] left-[0.81px] flex h-[51px] w-[202.1590576171875px] items-center justify-center font-pixelify text-[20px] leading-[51px] font-normal capitalize text-center text-about-bubble-text [-webkit-text-stroke:2px_var(--color-title-outline)] [paint-order:stroke_fill]">
          Hours
        </p>
      </section>
      <h2 className="absolute top-[141.05px] left-[226.29px] flex h-[108px] w-[292px] items-center justify-center whitespace-nowrap font-pixelify text-[90px] leading-[100%] font-normal tracking-[0.07em] capitalize text-title-fill [-webkit-text-stroke:5px_var(--color-title-outline)] [paint-order:stroke_fill] [filter:drop-shadow(6px_5px_4px_var(--color-title-shadow))]">
        About
      </h2>
      <p className="absolute top-[305.93px] left-[69.65px] h-[180px] w-[645.27392578125px] font-pixelify text-[24px] leading-[45px] font-normal tracking-[0%] text-ocean-depth">
        BeachHacks is one of the largest hackathons hosted at California State
        University Long Beach.
        <br />
        This year BeachHacks 10 will be hosted at the Pointe. Interested in
        seeing what you can build yourself?
      </p>
      <p className="absolute top-[494.82px] left-[69.65px] h-[56px] w-[558.6698608398438px] font-pixelify text-[16px] leading-[28px] font-normal tracking-[0%] text-about-note">
        Due to the{' '}
        <span className="text-about-alert">
          closure of the USU and venue restrictions
        </span>
        , this event will <span className="text-about-alert">NOT</span> be an
        overnight on-campus event like prior BeachHacks.
      </p>
      <p className="absolute top-[584.48px] left-[864.06px] h-[45px] w-[335.49072265625px] font-pixelify text-[24px] leading-[45px] font-normal tracking-[0%] text-ocean-depth">
        Questions? <span className="underline decoration-solid">Read the FAQ →</span>
      </p>
    </section>
  )
}

export default About