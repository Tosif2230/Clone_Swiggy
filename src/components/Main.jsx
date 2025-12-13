import React from "react";
import RestaurantCard from "./RestaurantCard";
import ApiCalling from "./ApiCalling";


function Main() {
  let restArr = ApiCalling();
  return (
    <div className="bg-gray-50">
      <h1 className="text-3xl font-bold mx-25">Restaurants with online food delivery in Jodhpur</h1>
      <div className="flex flex-wrap justify-center items-center mx-auto">
       <RestaurantCard restArr={restArr}/>
      </div>
    </div>
  );
}

export default Main;
