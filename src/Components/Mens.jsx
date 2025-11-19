import React from "react";
import { useState,useEffect } from "react";
import axios from "axios";
import Men_Wear from "./Men_Wear.jsx";

function Mens(){
    const [men_items,setmen_items] = useState([])

    useEffect(() => {
        axios.get("https://dummyjson.com/products/category/mens-shirts")
        .then((response) => {
            setmen_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])


    return (
        <div className="w-full h-full p-5 bg-gray-100">
            <div className="flex flex-wrap gap-6">
           {men_items.map((item) => {
            return <Men_Wear key={item.id} item={item} />;
            })}
           </div>
        </div>
    )

}

export default Mens