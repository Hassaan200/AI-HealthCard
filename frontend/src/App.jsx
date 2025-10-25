import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import HealthCard from './components/HealthCard'
import ViewCard from './components/ViewCard'
import { Route, Routes, BrowserRouter } from 'react-router-dom'

function App() {
  

  return (
    <>
     <Navbar/>
     <Routes>
     <Route path='/' element={<Home/>}/>
     <Route path='/createcard' element={<HealthCard/>}/>
     <Route path='/viewcard' element={<ViewCard/>}/>
     </Routes>
     
    </>
  )
}    

export default App
