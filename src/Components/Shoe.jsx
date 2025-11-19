import React from "react";
import { useNavigate } from "react-router-dom";

function Shoe({shoe}){
    const navigate = useNavigate()
    return (
        <div onClick={() => {navigate(`/products/${shoe.id}`)}}  className="h-[24rem] w-[14rem] bg-white shadow-md rounded-md p-5 transition-transform duration-300 hover:scale-105 cursor-pointer"  key={shoe.id}>
            <img
              src={shoe.thumbnail}
              alt={shoe.title}
              className="w-full  h-[17rem] object-cover rounded"
            />
            <p><strong>{shoe.brand}</strong></p>
            <p className="text-xs text-gray-500">{shoe.title}</p>
            <p className="text-sm"><strong>Rs.{Math.round(shoe.price*100)}</strong></p>
            
        </div>
    )
}

export default Shoe