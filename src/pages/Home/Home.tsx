
import { useState } from 'react'
import type { ComponentType } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Navbar from '@/components/Navbar'
import { sectionPages, type SectionPage } from './sectionPages'
import About from './About'
import FAQ from './FAQ'
import Judges from './Judges'
import Landing from './Landing'
import Prizes from './Prizes'
import Sponsors from './Sponsors'
import Tracks from './Tracks'

const pageComponents = {
  about: About,
  tracks: Tracks,
  prizes: Prizes,
  judges: Judges,
  sponsors: Sponsors,
  faq: FAQ,
} satisfies Record<SectionPage, ComponentType>

function Home() {
  const [activePage, setActivePage] = useState<SectionPage>('about')
  const [direction, setDirection] = useState(1)
  const prefersReducedMotion = useReducedMotion()
  const activeIndex = sectionPages.findIndex(({ id }) => id === activePage)
  const ActivePage = pageComponents[activePage]
  const slideOffset = prefersReducedMotion ? 0 : 48
  const pageVariants = {
    enter: (pageDirection: number) => ({
      opacity: 0,
      x: pageDirection * slideOffset,
    }),
    center: { opacity: 1, x: 0 },
    exit: (pageDirection: number) => ({
      opacity: 0,
      x: pageDirection * -slideOffset,
    }),
  }

  function changePage(page: SectionPage) {
    const nextIndex = sectionPages.findIndex(({ id }) => id === page)
    setDirection(nextIndex >= activeIndex ? 1 : -1)
    setActivePage(page)
  }

  return (
    <>
      <Landing />
      <section id="event-sections" className="bg-[#C8EAF8]">
        <Navbar activePage={activePage} onPageChange={changePage} />
        <div aria-live="polite">
          <AnimatePresence
            mode="wait"
            initial={false}
            custom={direction}
          >
            <motion.div
              key={activePage}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
            >
              <ActivePage />
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}

export default Home