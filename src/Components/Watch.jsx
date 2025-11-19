import React from "react";
import { useNavigate } from "react-router-dom";
function Watch({watch}){
    const navigate = useNavigate()
    return (
        <div onClick={() => {navigate(`/products/${watch.id}`)}} className="h-[24rem] w-[14rem] bg-white shadow-md rounded-md p-5 transition-transform duration-300 hover:scale-105 cursor-pointer"  key={watch.id}>
            <img
              src={watch.thumbnail}
              alt={watch.title}
              className="w-full  h-[17rem] object-cover rounded"
            />
            <p><strong>{watch.brand}</strong></p>
            <p className="text-xs text-gray-500">{watch.title}</p>
            <p className="text-sm"><strong>Rs.{Math.round(watch.price*100)}</strong></p>

        </div>
    )
}

export default Watch