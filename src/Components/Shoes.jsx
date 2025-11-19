import React from "react";
import Shoe from "./Shoe.jsx";
import { useState,useEffect } from "react";
import axios from "axios";

function Shoes(){
    const [men_items,setmen_items] = useState([])
    const [women_items,setwomen_items] = useState([])

    useEffect(() => {
        axios.get("https://dummyjson.com/products/category/mens-shoes")
        .then((response) => {
            setmen_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })

        axios.get("https://dummyjson.com/products/category/womens-shoes")
        .then((response) => {
            setwomen_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])


    const all_shoes = [...men_items,...women_items]


    return (
        <div className="w-full h-full p-5 bg-gray-100">
            <div className="flex flex-wrap gap-6">
           {all_shoes.map((shoe) => {
            return <Shoe key={shoe.id} shoe={shoe} />;
            })}
           </div>
        </div>
    )

}

export default Shoes