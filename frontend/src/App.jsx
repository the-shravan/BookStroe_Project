import React from 'react'
import Navbar from './component/Navbar'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Footer from './component/Footer'
import Home from './pages/Home'
import Cource from './pages/Cource'
import Signup from './component/Signup'
import Contact from './pages/Contact'
import { ToastContainer } from 'react-toastify';
import { useAuth } from './context/AuthProvider'




const App = () => {
  const [authUser] = useAuth()

  const requireAuth = (element) => (authUser ? element : <Navigate to='/signup' replace />);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-black dark:bg-slate-900 dark:text-white transition-colors duration-300">
        <Navbar />
        <Routes>
          <Route path='/' element={requireAuth(<Home />)} />
          <Route path='/cource' element={requireAuth(<Cource />)} />
          <Route path='/contact' element={requireAuth(<Contact />)} />
          <Route path='/signup' element={authUser ? <Navigate to='/' replace /> : <Signup />} />
          <Route path='*' element={<Navigate to={authUser ? '/' : '/signup'} replace />} />
        </Routes>
        <ToastContainer />
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App