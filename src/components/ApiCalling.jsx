import axios from "axios";
import React, { useEffect, useState } from "react";

function ApiCalling() {
  const [restaurants, setRestaurents] = useState([]);

  useEffect(() => {
    const API =
      "https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=26.26920&lng=73.00900&carousel=true&third_party_vendor=1";
    async function calling() {
      let resp = await axios.get(API);
      // console.log(resp.data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)
      setRestaurents(resp.data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
    }
    calling();
  }, []);
  return restaurants;
}

export default ApiCalling;
