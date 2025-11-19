import React from "react";
import { useState,useEffect } from "react";
import Jewel from "./Jewel.jsx";
import axios from "axios";

function Jewels(){
    const [jewel_items,setjewel_items] = useState([])

    useEffect(() => {
        axios.get("https://dummyjson.com/products/category/womens-jewellery")
        .then((response) => {
            setjewel_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])

    return (
        <div className="w-full h-full p-5 bg-gray-100">
            <div className="flex flex-wrap gap-6">
           {jewel_items.map((item) => {
            return <Jewel key={item.id} item={item} />;
            })}
           </div>
        </div>
    )

}

export default Jewels