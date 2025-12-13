import React from "react";

function RestaurantCard() {
  return (
    <div>
      <div className="m-10">
        <img
          className="h-50 w-70 rounded-2xl overflow-hidden"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/9/1/61907367-c928-4cfd-b0c7-29852d3d887e_84713.JPG"
          alt=""
        />
        <div className="mx-3 mt-2">
          <h1 className="font-bold text-2xl">Pizza Hut</h1>
          <span className="font-bold text-xl">4.2</span>
          <span className="font-bold text-xl mx-3">15-20 mins</span>
          <p className="text-gray-500 font-semibold text-xl">Pizzas</p>
          <p className="text-gray-500 font-semibold text-xl">Sardarpura</p>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;
