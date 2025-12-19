import Clock from "./Clock"
import RestaurantCard from "./RestaurantCard";
import ApiCalling from "./ApiCalling";
import { useEffect, useState } from "react";
import Search from "./Search";

function Main() {
  let restArr = ApiCalling();
  const [allRestaurentArr,setAllRestaurentArr] = useState(restArr)
  const [isClicked1,setIsClicked1] = useState(false)
  const [isClicked2,setIsClicked2] = useState(false)

  useEffect(()=>{
    if(restArr && restArr.length){
      setAllRestaurentArr(restArr)
    }
      //This process is checked process whil using Dependent API
  },[restArr])

  function handleRating(){
      setAllRestaurentArr(restArr.filter((restaurent)=>restaurent.info.avgRating >= 4.2))
      setIsClicked1(true)
      setIsClicked2(false)
  }
  function handleReset(){
      setAllRestaurentArr(restArr)
      setIsClicked1(false)
      setIsClicked2(true)
  }

  return (
    <div className="bg-gray-50">
      <Clock />
      <h1 className="text-3xl font-bold mx-25">Restaurants with online food delivery in Jodhpur</h1>
      <button onClick={handleRating} className={isClicked1?"bg-yellow-300 border rounded-lg m-5 p-2 cursor-pointer":"border rounded-lg m-5 p-2 cursor-pointer"}>Rating 4.2+</button>
      <button onClick={handleReset} className={isClicked2?"bg-yellow-300 border rounded-lg m-5 p-2 cursor-pointer":"border rounded-lg m-5 p-2 cursor-pointer"}>Reset</button>
      
      <div>
        <Search restArr={restArr} setAllRestaurentArr={setAllRestaurentArr} />
      </div>
      
      <div className="flex flex-wrap justify-center items-center mx-auto">
        <RestaurantCard restArr={allRestaurentArr} />
      </div>
    </div>
  );
}

export default Main;
