import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Header } from './Components/header'
import { HeroSection } from './Components/hero'
import { About } from './Components/about'
import { Services } from './Components/services'
import { Skills } from './Components/skills'
import { Projects } from './Components/project'
import { Clients } from './Components/clients'
import { Contact } from './Components/contact'
import { Footer } from './Components/footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    < Header />
    < HeroSection/>
    < About />
    < Services/>
    < Skills/>
    < Projects />
    < Clients />
    < Contact />
    < Footer />
    </>
  )
}

export default App
