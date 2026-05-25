import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import About from "./components/About"
import Skills from "./components/Skills"
import Certification from "./components/Certification"
import Projets from "./components/Projet"

function App() {
  return (
    <div className="bg-[#0f172a] min-h-screen overflow-x-hidden w-full max-w-[100vw]">
       
      <Navbar />
      <Hero />
      <About />
      <Skills/>
     
      
      
      <Projets/>
      <Certification/>
      
    </div>
  )
}

export default App
