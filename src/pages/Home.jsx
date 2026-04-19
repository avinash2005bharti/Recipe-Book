import { useEffect } from 'react'
import React from 'react'
import axios from '../utils/axios'   // ✅ import instance
import chefImg from "../assets/chefday.jpg";
import bgImg from "../assets/background_home.jpg";


const Home = () => {

  const getproduct = async () => {
    try {
      const { data } = await axios.get("/products"); // ✅ use instance
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() =>{
    console.log("Home.jsx Mounted");
    getproduct();
    return ()=>{
      console.log("Home.jsx Unmounted");
    }
  })

  return (
    <div
     className="h-112.5  bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImg})` }}>
      <small className='text-8xl absolute right-[33%] mt-8 font-bold  italic'>Wan<span className='text-red-400'>na</span> Co<span className='text-red-400'>ok ?</span></small>
      <img className=' h-[60vh] opacity-70 w-1/4 rounded-4xl p-6 m-12.5' src={chefImg} alt="chef" />
    </div>
  )
}

export default Home;