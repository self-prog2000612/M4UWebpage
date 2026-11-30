import { Navigate, Route, Routes } from 'react-router'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { ScrollManager } from './components/layout/ScrollManager'
import { privacyPolicy, termsOfUse } from './data/legal'
import { useTheme } from './hooks/useTheme'
import { HomePage } from './pages/HomePage'
import { LegalPage } from './pages/LegalPage'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <ScrollManager />
      <Header theme={theme} onToggleTheme={toggle} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path={privacyPolicy.path} element={<LegalPage doc={privacyPolicy} />} />
          <Route path={termsOfUse.path} element={<LegalPage doc={termsOfUse} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
