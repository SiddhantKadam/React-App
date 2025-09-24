import {restaurantResponseData} from "../utils/MockedData.js";
import { useState } from "react";

const Restaurants = ({ image, name, rating, short_address, cuisines, delivery_time }) => {
    return (
        <div className="restaurants">
            <img src={image} width="100%" height="130" alt="Banner" />
            <div className="content">
                <h3>{name}</h3>
                <div>
                    <span className="rating">{rating} ☆</span>
                    <span style={{ marginLeft: "5px" }}>| {delivery_time}</span>
                </div>
                <div style={{ marginTop: "12px" }}><span className="cuisines">{cuisines.join(", ")}</span></div>
                <div className="short_address" style={{ marginTop: "10px" }}><span>{short_address}</span></div>
            </div>
        </div>
    )
}

const RestaurantsList = () => {
    let [boolean, setBoolean] = useState(false);
    let [filteredRestaurants, setFilteredRestaurants] = useState(restaurantResponseData);
    return (
        <>
            <div className="display-flex">
                <button className={`${boolean ? "high-rating" : "low-rating"} filter-btn`} onClick={($event) => {
                    const flag = boolean ? false : true;
                    setBoolean(flag);
                    if (flag) {
                        const filtered4RatingsRestaurants = filteredRestaurants.filter(restaurant => restaurant.rating >= 4.5);
                        setFilteredRestaurants(filtered4RatingsRestaurants);
                    } else {
                        setFilteredRestaurants(restaurantResponseData);
                    }
                }}>4 star restaurants</button>
            </div>
            <div className="restaurant-list">
                {
                    filteredRestaurants.map((restaurant) => {
                        return <Restaurants key={restaurant.id} {...restaurant} />
                    })
                }
            </div>
        </>
    )
}

export default RestaurantsList;