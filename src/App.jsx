import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Layout from './Components/Layout'
import Home from './Components/Home'
import Cars from './Pages/Cars'
import Login from './Pages/Login'
import Register from './Pages/Register'
import ForgotPassword from './Pages/Forgotpassword'
import Service from './Pages/Service'
import About from './Pages/About'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' index element={<Home />} />
          <Route path='/cars' element={<Cars />} />
          <Route path='/service' element={<Service />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/forgotpassword' element={<ForgotPassword />}/>
          <Route path='/about' element={<About />}/>
          <Route path='/contact' element={<Contact />}/>
        </Route>
      </Routes>
    </Router>
  )
}

export default App
