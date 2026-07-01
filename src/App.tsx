import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import About from './pages/about'
import Service from './pages/service'
import Arts from './pages/art'
import Contact from './pages/contact'


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About/>} />
      <Route path="/art" element={<Arts/>} />
      <Route path="/service" element={<Service/>} />
      <Route path="/contact" element={<Contact/>} />
    </Routes>
  )
}
