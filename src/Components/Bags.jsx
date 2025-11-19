import React from "react";
import { useState,useEffect } from "react";
import Bag from "./Bag.jsx";
import axios from "axios";

function Bags(){
    const [bag_items,setbag_items] = useState([])

    useEffect(() => {
        axios.get("https://dummyjson.com/products/category/womens-bags")
        .then((response) => {
            setbag_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])

    return (
        <div className="w-full h-full p-5 bg-gray-100">
            <div className="flex flex-wrap gap-6">
           {bag_items.map((item) => {
            return <Bag key={item.id} item={item} />;
            })}
           </div>
        </div>
    )

}

export default Bags