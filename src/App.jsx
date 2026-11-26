import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { SmoothScrollProvider } from './components/animations/SmoothScrollProvider'
import { RouteFallback } from './components/ui/RouteFallback'
import { navigation } from './data/navigation'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const WebDesign = lazy(() => import('./pages/WebDesign'))
const Development = lazy(() => import('./pages/Development'))
const DesignAndDevelopment = lazy(() => import('./pages/DesignAndDevelopment'))
const WordPressWebsites = lazy(() => import('./pages/WordPressWebsites'))
const DigitalMarketing = lazy(() => import('./pages/DigitalMarketing'))
const HowWeWork = lazy(() => import('./pages/HowWeWork'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  const location = useLocation()

  return (
    <SmoothScrollProvider>
      <Layout>
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/web-design" element={<WebDesign />} />
            <Route path="/development" element={<Development />} />
            <Route path="/design-and-development" element={<DesignAndDevelopment />} />
            <Route path="/wordpress-websites" element={<WordPressWebsites />} />
            <Route path="/digital-marketing" element={<DigitalMarketing />} />
            <Route path="/how-we-work" element={<HowWeWork />} />
            <Route path="/contact" element={<Contact />} />
            {Object.entries(navigation.redirects).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </SmoothScrollProvider>
  )
}

export default App
