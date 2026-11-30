import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { Coaching } from './components/sections/Coaching'
import { CredentialsStrip } from './components/sections/CredentialsStrip'
import { DpTable } from './components/sections/DpTable'
import { Faq } from './components/sections/Faq'
import { FinalCta } from './components/sections/FinalCta'
import { Hero } from './components/sections/Hero'
import { Patterns } from './components/sections/Patterns'
import { Questions } from './components/sections/Questions'
import { Reviews } from './components/sections/Reviews'
import { WhoICoach } from './components/sections/WhoICoach'
import { WhyOneOnOne } from './components/sections/WhyOneOnOne'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <Header theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <CredentialsStrip />
        <Questions />
        <WhoICoach />
        <WhyOneOnOne />
        <Patterns />
        <DpTable />
        <Coaching />
        <Reviews />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
