import React, { useContext } from 'react'
import { recipecontext } from "../context/RecipeContext"
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'; // ✅ IMPORTANT
import RecipeCard from "../components/RecipeCard"

const Recipes = () => {

  const { data } = useContext(recipecontext)

  const renderrecipes = data.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ))

  return (
    <div className='flex flex-wrap gap-x-7.5'>
      <ToastContainer /> {/* same rakha */}
      {renderrecipes}
    </div>
  )
}

export default Recipes;