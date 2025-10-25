import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import HealthCard from './components/HealthCard'
import { Route, Routes, BrowserRouter } from 'react-router-dom'

function App() {
  

  return (
    <>
     <Navbar/>
     <Routes>
     <Route path='/' element={<Home/>}/>
     <Route path='/createcard' element={<HealthCard/>}/>
     </Routes>
     
    </>
  )
}    

export default App
