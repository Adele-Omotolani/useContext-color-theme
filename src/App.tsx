import React, { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import StaticLayout from './Component/StaticLayout'
import Home from './Component/Home'
import About from './Component/About'
import Feature from './Component/Feature'
import Service from './Component/Service'
import Contact from './Component/Contact'
import { myContext } from './Component/theme'



const App:React.FC = ()=>{

const [bg,setBg] = useState(false)

const handleBg = () =>{
  setBg((prev) => !prev)
} 


  return (
    <div>
      <myContext.Provider value={{handleBg,bg}}>
        <Routes>
          <Route element={<StaticLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Feature />} />
            <Route path="/service" element={<Service />} />
            <Route path="/Contact" element={<Contact />} />
          </Route>
        </Routes>
      </myContext.Provider>
    </div>
  );
}


export default App
