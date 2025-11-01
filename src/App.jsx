import About from "./components/About"
import Contact from "./components/Contact"
import Info from "./components/Info"
import Landing from "./components/Landing"
import Navbar from "./components/navbar"
import Portfolio from "./components/Portfolio"
import Projects from "./components/Projects"

const App = () => {
  return (
    <>
      <Navbar />
      <Landing />
      <About />
      <Portfolio />
      <Projects />
      <Contact />
    </>
  )
}

export default App