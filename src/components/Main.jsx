import React from "react";
import RestaurantCard from "./RestaurantCard";

function Main() {
  return (
    <div className="bg-gray-50">
      <h1 className="text-3xl font-bold mx-41">Restaurants with online food delivery in Jodhpur</h1>
      <div className="flex flex-wrap justify-center items-center mx-5">
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
       <RestaurantCard/>
      </div>
    </div>
  );
}

export default Main;
