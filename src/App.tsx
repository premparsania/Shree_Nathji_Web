import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import About from './components/About.tsx'
import ManufacturingShowcase from './components/ManufacturingShowcase.tsx'
import Products from './components/Products.tsx'
import PackagingShowcase from './components/PackagingShowcase.tsx'
import Commitment from './components/Commitment.tsx'
import Features from './components/Features.tsx'
import Goals from './components/Goals.tsx'
import Estimate from './components/Estimate.tsx'
import Blog from './components/Blog.tsx'
import Footer from './components/Footer.tsx'

export default function App() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <ManufacturingShowcase />
        <Products />
        <PackagingShowcase />
        <Commitment />
        <Features />
        <Goals />
        <Estimate />
        <Blog />
      </main>
      <Footer />
    </>
  )
}
