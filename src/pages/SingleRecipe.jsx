import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useForm } from "react-hook-form"
import { recipecontext } from '../context/RecipeContext'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'


const SingleRecipe = () => {
  const { data, setdata } = useContext(recipecontext)
  const navigate = useNavigate();
  const params = useParams();
  const recipe = data.find((recipe) => String(recipe.id) == params.id);

  const {
    register,
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      title: recipe.title,
      chef: recipe.chef,
      image: recipe.image,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
      desc: recipe.desc,
      category: recipe.category.value,

    },
  });

  const UpdateHandler = (recipe) => {
    const index = data.findIndex((recipe) => params.id == recipe.id);
    const copydata = [...data];
    copydata[index] = { ...copydata[index], ...recipe };
    setdata(copydata);
    localStorage.setItem("recipe", JSON.stringify(copydata))
    toast.success("Recipe udated");
    // navigate("/recipes");
  }

  const DeleteHandler = () => {
    const filterdata = data.filter((r) => r.id != params.id);
    setdata(filterdata)
    localStorage.setItem("recipe", JSON.stringify(filterdata))
    toast.success("Recipe Delted");
    navigate("/recipes");

  }



  const [fav, setfav] = useState(JSON.parse(localStorage.getItem("fav")) || [])
  const FavHandler = () => {
    const exists = fav.find((f) => f.id === recipe.id);

    if (!exists) {
      const copyfav = [...fav, recipe];
      setfav(copyfav);
      localStorage.setItem("fav", JSON.stringify(copyfav));
      toast.success("Added to favorites");
    } else {
      toast.info("Already in favorites");
    }
  };

  const UnFavHandler = () => {
    const filterfav = fav.filter((f) => f.id !== recipe.id);
    setfav(filterfav);
    localStorage.setItem("fav", JSON.stringify(filterfav));
    toast.success("Removed from favorites");
  };

  // useEffect(()=>{
  //   console.log("SingleREcipe.jsx mounted")
  //   return ()=>{
  //     console.log("SingleRecipe.jsx unmount")
  //   }
  // },[favorite])



  return recipe ? (
    <div className='w-full flex h-full gap-6'>

      {/* LEFT PART */}
      <div className='left w-1/2 p-6 text-white bg-gray-800 h-full'>
        {fav.find((f) => f.id === recipe.id) ? (
          <img onClick={UnFavHandler} className="absolute h-6.5 right-[55%] mt-4.5" src="https://cdn-icons-png.flaticon.com/128/11337/11337780.png" ></img>
        ) : (
          <img onClick={FavHandler} className='absolute h-6.5 right-[55%] mt-4.5' src="https://cdn-icons-png.flaticon.com/128/17330/17330312.png" ></img>
        )}
        {/* Title */}
        <h1 className='text-5xl font-black mb-6'>
          {recipe.title}
          <div className='block mt-4 text-lg text-red-400'>
            by : {recipe.chef}
          </div>
        </h1>

        {/* Grid */}
        <div className='grid grid-cols-2 gap-5'>

          {/* Image */}
          <img
            className="w-full h-62.5 object-cover rounded-md"
            src={recipe.image}
            alt=''
          />

          {/* Ingredients */}
          <div className='border border-gray-700 rounded-md p-4'>
            <h2 className='text-lg font-semibold mb-2 text-gray-400'>Ingredients</h2>
            <p className='text-gray-300 whitespace-pre-line'>
              {recipe.ingredients}
            </p>
          </div>

          {/* Instructions */}
          <div className='border border-gray-700 rounded-md p-4'>
            <h2 className='text-lg font-semibold mb-2 text-gray-400'>Instructions</h2>
            <p className='text-gray-300 whitespace-pre-line'>
              {recipe.instructions}
            </p>
          </div>

          {/* Description */}
          <div className='border border-gray-700 rounded-md p-4'>
            <h2 className='text-lg font-semibold mb-2 text-gray-400'>Description</h2>
            <p className='text-gray-300 whitespace-pre-line'>
              {recipe.desc}
            </p>
          </div>

        </div>
      </div>

      {/* RIGHT PART */}
      <form
        onSubmit={handleSubmit(UpdateHandler)}
        className="right w-1/2 p-4 mt-4 h-full"
      >
        <ToastContainer />

        <input
          className='block border-b outline-0 p-2 mb-2 w-full'
          {...register("image")}
          type="url"
          placeholder='Enter the Image url'
        />

        <input
          className='block border-b outline-0 p-2 mb-2 w-full'
          {...register("title")}
          type="text"
          placeholder='Recipe title'
        />

        <input
          className='block border-b outline-0 p-2 mb-2 w-full'
          {...register("chef")}
          type="text"
          placeholder='Chef Name'
        />

        <textarea
          className='block border-b outline-0 p-2 mb-2 w-full h-48'
          {...register("ingredients")}
          placeholder='Write ingredients separated by comma'
        />

        <textarea
          className='block border-b outline-0 p-2 mb-2 w-full h-48'
          {...register("instructions")}
          placeholder='Write instructions separated by comma'
        />

        <textarea
          className='block border-b outline-0 p-2 mb-2 w-full h-32'
          {...register("desc")}
          placeholder='Write description'
        />

        <select
          className='block mt-4.5 border-b outline-0 p-2 mb-2 bg-gray-900 text-white w-1/4'
          {...register("category")}
        >
          <option value="BreakFast">BreakFast</option>
          <option value="Lunch">Lunch</option>
          <option value="Snack">Snack</option>
          <option value="Dinner">Dinner</option>
        </select>

        {/* Buttons */}
        <div className="mt-5 flex gap-4">
          <button
            type="submit"
            className='bg-blue-900 px-4 py-2 rounded text-white hover:scale-105 transition'
          >
            Update Recipe
          </button>

          <button
            type="button"
            onClick={DeleteHandler}
            className='bg-red-600 px-4 py-2 rounded text-white hover:scale-105 transition'
          >
            Delete Recipe
          </button>
        </div>

      </form>

    </div>
  ) : (
    "Loading..."
  );
}
export default SingleRecipe
//56:22 