import Bubble from '@/assets/Bubble.png'
import CyanStar from '@/assets/Cyan Star.png'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const firstHalfQuestions = [
  {
    title: 'What is a Hackathon?',
    description:
      "Hackathons are events where programmers collaborate together to create new software and hardware projects. While websites and mobile apps are common types of projects, you are encouraged to build anything you can imagine. The goal is to learn new skills, meet fellow innovators, and leave with a functional prototype that didn't exist before the event started.",
  },
  { title: 'Who can participate?', description: 'To be announced' },
  { title: 'What does it cost?', description: 'To be announced' },
  { title: 'What can I build?', description: 'To be announced' },
  { title: 'Do I need a team to register?', description: 'To be announced' },
  {
    title: 'What if I can’t attend after registering?',
    description: 'To be announced',
  },
  { title: 'Where is BeachHacks held?', description: 'To be announced' },
]

const secondHalfQuestions = [
  { title: 'Is parking available?', description: 'To be announced' },
  { title: 'What facilities are NOT provided?', description: 'To be announced' },
  {
    title: 'Can I switch tracks during the event?',
    description: 'To be announced',
  },
  {
    title: 'Can I submit to multiple tracks?',
    description: 'To be announced',
  },
  {
    title: 'What is the BeachHacks Code of Conduct?',
    description: 'To be announced',
  },
  {
    title: 'What is the MLH Code of Conduct?',
    description: 'To be announced',
  },
]

function FAQ() {
  return (
    <section id="faq" className="relative min-h-svh bg-faq">
      <img
        src={Bubble}
        alt=""
        aria-hidden="true"
        className="absolute top-[115.05px] left-[580px] h-[157.2471354697061px] w-[145.4113361370564px] rotate-[16deg] object-cover object-left"
      />
      <h1 className="absolute top-[141.05px] left-1/2 flex h-[108px] w-[166px] -translate-x-1/2 items-center justify-center whitespace-nowrap font-pixelify text-[90px] leading-[100%] font-normal tracking-[0.07em] text-title-fill uppercase [-webkit-text-stroke:5px_var(--color-title-outline)] [paint-order:stroke_fill] [filter:drop-shadow(6px_5px_4px_var(--color-title-shadow))]">
        FAQ
      </h1>
      <div className="absolute inset-x-0 top-[300px] mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-x-25 px-6 md:grid-cols-2 md:px-[69.65px]">
        {/* First half layout */}
        <Accordion multiple>
          {firstHalfQuestions.map(({ title, description }) => (
            <AccordionItem
              key={title}
              value={title}
              className="border-0 not-last:border-b-0"
            >
              <AccordionTrigger className="w-full cursor-pointer border-0 p-0 hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
                <span className="flex w-full items-center justify-between gap-4">
                  <span className="font-pixelify text-[24px] leading-[45px] font-bold text-faq-subtitle underline decoration-solid">
                    {title}
                  </span>
                  <img
                    src={CyanStar}
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-9 shrink-0 transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-[-47.6deg]"
                  />
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <p className="font-pixelify text-[16px] leading-[30px] font-normal text-faq-subtitle">
                  {description}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        {/* Second half layout */}
        <Accordion multiple>
          {secondHalfQuestions.map(({ title, description }) => (
            <AccordionItem
              key={title}
              value={title}
              className="border-0 not-last:border-b-0"
            >
              <AccordionTrigger className="w-full cursor-pointer border-0 p-0 hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
                <span className="flex w-full items-center justify-between gap-4">
                  <span className="font-pixelify text-[24px] leading-[45px] font-bold text-faq-subtitle underline decoration-solid">
                    {title}
                  </span>
                  <img
                    src={CyanStar}
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-9 shrink-0 transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-[-47.6deg]"
                  />
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <p className="font-pixelify text-[16px] leading-[30px] font-normal text-faq-subtitle">
                  {description}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export default FAQ
