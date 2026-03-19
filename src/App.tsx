import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <footer className="bg-dark text-white py-8 px-6 text-center">
        <p>© 2024 Vicente Gándara. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}

export default App
