import { Coaching } from '../components/sections/Coaching'
import { CredentialsStrip } from '../components/sections/CredentialsStrip'
import { DpTable } from '../components/sections/DpTable'
import { Faq } from '../components/sections/Faq'
import { FinalCta } from '../components/sections/FinalCta'
import { Hero } from '../components/sections/Hero'
import { Patterns } from '../components/sections/Patterns'
import { Questions } from '../components/sections/Questions'
import { WhoICoach } from '../components/sections/WhoICoach'
import { WhyOneOnOne } from '../components/sections/WhyOneOnOne'

export function HomePage() {
  return (
    <>
      <Hero />
      <CredentialsStrip />
      <Questions />
      <WhoICoach />
      <WhyOneOnOne />
      <Patterns />
      <DpTable />
      <Coaching />
      <Faq />
      <FinalCta />
    </>
  )
}
