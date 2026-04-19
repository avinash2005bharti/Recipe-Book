import React, { useState, createContext, useEffect } from 'react'

export const recipecontext = createContext(null);

const RecipeContext = (props) => {
  const [data, setdata] = useState([]);
   useEffect(()=>{
    setdata(JSON.parse(localStorage.getItem("recipe"))|| [])
   },[])
  return (
    <recipecontext.Provider value={{ data, setdata }}>
      {props.children}
    </recipecontext.Provider>
  )
}

export default RecipeContext;
// {
//       id: 1,
//       title: "Classic Margherita Pizza",
//       ingredients: [
//         "Pizza dough",
//         "Tomato sauce",
//         "Fresh mozzarella cheese"
//       ],
//       instructions: [
//         "Preheat oven",
//         "Bake pizza"
//       ],
//       image: "https://cdn.dummyjson.com/recipe-images/1.webp",
//       chef: "Bagodar",
//       category: "Dinner",
//       desc: ["Tasty pizza"]
//     }



