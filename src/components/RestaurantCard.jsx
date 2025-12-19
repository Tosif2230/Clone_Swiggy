import React from "react";
import { Link } from "react-router-dom";

function RestaurantCard({ restArr }) {
  return restArr.map((item, index) => {
    return (
      <Link to={`restaurent/${item.info.id}`}>
      <div>
        <div key={index} className="m-6">
          <img
            className="h-50 w-70 rounded-2xl overflow-hidden"
            src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${item.info.cloudinaryImageId}`}
          />
          <div className="mx-3 mt-2">
            <h1 className="font-bold text-xl">{item.info.name}</h1>
            <span className="font-bold text-xl">{item.info.avgRating}</span>
            <span className="font-bold text-xl mx-3">
              {item.info.sla.slaString}
            </span>
            <p className="text-gray-500 font-semibold text-xl">
              {item.info.cuisines[0]}
            </p>
            <p className="text-gray-500 font-semibold text-xl">
              {item.info.locality}
            </p>
          </div>
        </div>
      </div>
      </Link>
    );
  });
}

export default RestaurantCard;
