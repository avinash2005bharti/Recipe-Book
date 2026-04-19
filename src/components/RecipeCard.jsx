import React from 'react'
import { Link } from "react-router-dom"

const RecipeCard = (props) => {
  const { id, image, title, desc, chef } = props.recipe;

  return (
    <Link to={`/recipes/details/${id}`}
    className="hover:scale-105 mr-3 mb-3 w-[23vw] rounded overflow-hidden block mt-10">
      <img className='object-cover w-full h-[30vh]' src={image} alt='' />
      <h1 className='mt-2 px-2 font-black'>{title}</h1>
      <small className='px-2 text-red-400'>{chef}</small>
      <p>
        {desc.slice(0,100)}...{" "}
        <small className='text-blue-400'> more</small>
      </p>
    </Link>
  )
}

export default RecipeCard