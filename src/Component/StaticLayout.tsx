import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'



const StaticLayout:React.FC = () => {


    
  return (
    <div className='flex flex-col'>
        <Header/>
        <Outlet/>
    </div>
  )
}

export default StaticLayout