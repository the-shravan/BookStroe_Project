import React from 'react'
import Navbar from './component/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Footer from './component/Footer'
import Home from './pages/Home'
import Cource from './pages/Cource'
import Signup from './component/Signup'
import Contact from './pages/Contact'

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-black dark:bg-slate-900 dark:text-white transition-colors duration-300">
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cource' element={<Cource />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/signup' element={<Signup />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App