
import About from './About'
import FAQ from './FAQ'
import Judges from './Judges'
import Landing from './Landing'
import Prizes from './Prizes'
import Sponsors from './Sponsors'
import Tracks from './Tracks'

function Home() {
  return (
    <>
      <Landing />
      <About />
      <Tracks />
      <Prizes />
      <Judges />
      <Sponsors />
      <FAQ />
    </>
  )
}

export default Home