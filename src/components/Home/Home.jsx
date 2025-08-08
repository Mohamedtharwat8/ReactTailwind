import axios from "axios"
import { useEffect, useState } from "react";
import Card from './../Card/Card';


export default function Home() {
 let [meals,setMeals]=useState([])

 async function getMeals(){
try{
  let {data} = await axios.get("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood")
  setMeals(data.meals)
 
}catch{
  console.log("error")
}

  }
  useEffect(()=>{
    getMeals();
  },[])
 console.log(meals);

  return (
    <div className="container mx-auto">
      {/* lg => 4 md=>3 sm=>2 1 */}
      <div className="grid  lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-2" >
        {meals.map(meal=><Card key={meal.idMeal} data={meal}/>)}
      </div>
    </div>
  )
}
