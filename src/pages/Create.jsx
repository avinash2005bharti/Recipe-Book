import React, { useContext } from 'react'
import { useForm } from "react-hook-form"
import { nanoid } from 'nanoid'
import { recipecontext } from '../context/RecipeContext.jsx'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'; // ✅ IMPORTANT
import { useNavigate } from 'react-router-dom'

const Create = () => {
  const navigate = useNavigate();
  const { data, setdata } = useContext(recipecontext)


  const {
    register,
    handleSubmit,
    reset,
  } = useForm()

  const SubmitHandler = (recipe) => {
    recipe.id = nanoid()
     const copydata = [...data];
     copydata.push(recipe);
     setdata(copydata);
     localStorage.setItem("recipe",JSON.stringify(copydata))
    setdata([...(data) || [], recipe])
    reset();
    toast.success("Recipe udated");
    
    navigate("/recipes");
    
  }

  return (
  <form 
    onSubmit={handleSubmit(SubmitHandler)} 
    className="min-h-screen  bg-gray-800 text-white px-10 flex flex-col items-center mt-9.5"
  >
    <ToastContainer />
    

    {/* GRID LAYOUT */}
    <div className="grid grid-cols-3 gap-6 w-full max-w-6xl">

      {/* Image */}
      <input
        className='border border-gray-600 p-4 bg-transparent outline-none h-64'
        {...register("image")}
        type="url"
        placeholder='Drop image link'
      />

      {/* Ingredients */}
      <textarea
        className='border border-gray-600 p-4 bg-transparent outline-none h-64'
        {...register("ingredients")}
        placeholder='Enter ingredients'
      />

      {/* Instructions */}
      <textarea
        className='border border-gray-600 p-4 h-64 bg-transparent outline-none col-span-1 md:col-span-1'
        {...register("instructions")}
        placeholder='Enter instructions'
      />

      {/* Chef Name */}
      <input
        className='border border-gray-600 p-4 bg-transparent outline-none col-span-1'
        {...register("chef")}
        type="text"
        placeholder='Chef Name'
      />

      {/* Title */}
      <input
        className='border border-gray-600 p-4 bg-transparent outline-none col-span-1'
        {...register("title")}
        type="text"
        placeholder='Recipe Title'
      />

      {/* Category */}
      <select
        className='border border-gray-600 p-4 bg-gray-900 text-white outline-none col-span-1'
        {...register("category")}
      >
        <option value="BreakFast">BreakFast</option>
        <option value="Lunch">Lunch</option>
        <option value="Snack">Snack</option>
        <option value="Dinner">Dinner</option>
      </select>

      {/* Description (full width row) */}
      <textarea
        className='border border-gray-600 p-4 bg-transparent outline-none col-span-3'
        {...register("desc")}
        placeholder='Description'
      />

    </div>

    {/* BUTTON */}
    <button
      type="submit"
      className='mt-10 px-10 py-3 border border-gray-500 rounded-full hover:bg-green-500 transition'
    >
      Save
    </button>

  </form>

  )
}

export default Create;