import { useState } from 'react'
import './App.css'
import Navbar from './Pages/Navbar.jsx'
import Hero from './Pages/Hero.jsx'
import HighLights from './Pages/HighLights.jsx'
import Footer from './Pages/Footer.jsx'
import Product3D from './Pages/Product3D.jsx'
import Features from './Pages/Features.jsx'
import Processor from './Pages/Processor.jsx'
const App = () => {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <Navbar />
      <Hero />
      <HighLights />
      <Product3D />
      <Features />
      <Processor/>
      <Footer/>
    </>
  )
}

export default App
