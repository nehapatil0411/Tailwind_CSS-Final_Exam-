import Navbar from "./components/Navbar"
import Home from "./components/Home"
import About from "./components/About"
import Process from "./components/Process"
import Portfolio from "./components/Portfolio"
import Blog from "./components/Blog"
import Services from "./components/Services"
import ClientsSection from "./components/ClientsSection"
import TestimonialSection from "./components/Testiomonial"
import ContactSection from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  

  return (
    <>
      <Navbar/>
      <Home />
      <About />
      <Process />
      <Portfolio />
      <Blog />
      <Services />
      <ClientsSection/>
      <TestimonialSection/>
      <ContactSection /> 
      <Footer/> 
    </>
  )
}

export default App
