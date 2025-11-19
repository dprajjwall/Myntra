import React from "react";
import { useState,useEffect } from "react";
import Perfume from "./Perfume.jsx";
import axios from "axios";

function Perfumes(){
    const [perfume_items,setperfume_items] = useState([])

    useEffect(() => {
        axios.get("https://dummyjson.com/products/category/fragrances")
        .then((response) => {
            setperfume_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])

    return (
        <div className="w-full h-full p-5 bg-gray-100">
            <div className="flex flex-wrap gap-6">
           {perfume_items.map((item) => {
            return <Perfume key={item.id} item={item} />;
            })}
           </div>
        </div>
    )

}

export default Perfumes