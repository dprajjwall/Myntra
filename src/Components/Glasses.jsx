import React from "react";
import { useState,useEffect } from "react";
import Glass from "./Glass.jsx";
import axios from "axios";

function Glasses(){
    const [glass_items,setglass_items] = useState([])

    useEffect(() => {
        axios.get("https://dummyjson.com/products/category/sunglasses")
        .then((response) => {
            setglass_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])

    return (
        <div className="w-full h-full p-5 bg-gray-100">
            <div className="flex flex-wrap gap-6">
           {glass_items.map((item) => {
            return <Glass key={item.id} item={item} />;
            })}
           </div>
        </div>
    )

}

export default Glasses