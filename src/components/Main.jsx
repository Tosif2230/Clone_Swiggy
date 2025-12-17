import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import ApiCalling from "./ApiCalling";

function Main() {
  let restArr = ApiCalling();
  const [ratingAbove, setRatingAbove] = useState(restArr);

  useEffect(() => {
    if (restArr && restArr.length) {
      setRatingAbove(restArr);
    }
  }, [restArr]);

  const [clicked1, setClicked1] = useState(false);
  const [clicked2, setClicked2] = useState(false);

  function handleRating() {
    setRatingAbove[restArr.filter(() => restArr.avgRating >= 4.2)];
    setClicked1(true);
    setClicked2(false);
  }
  function handleReset() {
    setRatingAbove(restArr);
    setClicked1(false);
    setClicked2(true);
  }
  return (
    <div className="bg-gray-50">
      <h1 className="text-3xl font-bold mx-25">
        Restaurants with online food delivery in Jodhpur
      </h1>
      <button
        className={
          clicked1
            ? "bg-amber-500 border rounded-lg m-5 p-2 cursor-pointer"
            : "border rounded-lg m-5 p-2 cursor-pointer"
        }
        onClick={handleRating}
      >
        Rating 4.2+
      </button>
      <button
        className={
          clicked2
            ? "bg-amber-500 border rounded-lg m-5 p-2 cursor-pointer"
            : "border rounded-lg m-5 p-2 cursor-pointer"
        }
        onClick={handleReset}
      >
        Reset
      </button>
      <div className="flex flex-wrap justify-center items-center mx-auto">
        <RestaurantCard restArr={ratingAbove} />
      </div>
    </div>
  );
}

export default Main;
