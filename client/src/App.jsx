import React from 'react'
import Home from './Components/pages/Home'
import Header from './Components/navbar/Header'
import Footer from './Components/pages/Footer'
import Feature from './Components/pages/Feature'
import About from './Components/pages/About'
import Contact from './Components/pages/Contact'
import SignIn from './Components/pages/SignIn'
import SignUp from './Components/pages/SignUp'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={
              <>
                <Home />
                <Feature />
                <About />
                <Contact />
              </>
            } />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
