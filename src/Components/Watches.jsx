import React, { useState,useEffect } from "react";
import axios from "axios";
import Watch from "./Watch.jsx";

function Watches(){
    const [men_items,setmen_items] = useState([])
    const [women_items,setwomen_items] = useState([])

    useEffect(() => {
        axios.get("https://dummyjson.com/products/category/mens-watches")
        .then((response) => {
            setmen_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })

        axios.get("https://dummyjson.com/products/category/womens-watches")
        .then((response) => {
            setwomen_items(response.data.products)
            console.log(response)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])


    const all_watches = [...men_items,...women_items]


    return (
        <>
        <div className="w-full h-full p-5 bg-gray-100">
            <div className="flex flex-wrap gap-6">
           {all_watches.map((watch) => {
            return <Watch key={watch.id} watch={watch} />;
            })}
        </div>

        </div>
        </>
    )
}

export default Watches