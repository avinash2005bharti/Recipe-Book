import React from 'react'
import Mainroutes from "./routes/Mainroutes"
import Nav from './components/Nav'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const App = () => {
  return (
    <div 
    className='py-20 px-[10%] w-screen  min-h-screen text-white font-thin bg-gray-800'>
    <ToastContainer />
    
    <Nav />
    <Mainroutes />
    </div>
  )
}

export default App