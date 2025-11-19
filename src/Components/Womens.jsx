import React from "react";
import { useState,useEffect } from "react";
import axios from "axios";
import Women_Wear from "./Women_Wear.jsx";

function Womens(){
    const [women_items,setwomen_items] = useState([])

    useEffect(() => {
        axios.get("https://dummyjson.com/products/category/womens-dresses")
        .then((response) => {
            setwomen_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])


    return (
        <div className="w-full h-full p-5 bg-gray-100">
            <div className="flex flex-wrap gap-6">
           {women_items.map((item) => {
            return <Women_Wear key={item.id} item={item} />;
            })}
           </div>
        </div>
    )

}

export default Womens