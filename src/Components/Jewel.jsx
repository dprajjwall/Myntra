import React from "react";
import { useNavigate } from "react-router-dom";

function Jewel({item}){
    const navigate = useNavigate()
    return (
        <div onClick={() => {navigate(`/products/${item.id}`)}} className="h-[24rem] w-[14rem] bg-white shadow-md rounded-md p-5 transition-transform duration-300 hover:scale-105 cursor-pointer"  key={item.id}>
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full  h-[17rem] object-cover rounded"
            />
            <p><strong>{item.brand}</strong></p>
            <p className="text-xs "><strong>{item.title}</strong></p>
            <p className="text-sm"><strong>Rs.{Math.round(item.price*100)}</strong></p>

        </div>
    )
}

export default Jewel