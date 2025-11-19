import React from "react";

function Wishlist({wishitem, addtocart, deletewishitem}){
    return (
        <>
        <div className="px-[3rem] py-[2rem]">
            <div className="flex flex-wrap gap-3">
                {wishitem.map((item) => (
                    <div className="w-[15rem] h-fit p-5 rounded-md bg-white shadow-md">
                        <img src={item.thumbnail} alt={item.thumbnail} className="h-[15rem] relative"/>
                        <i  onClick = {() => deletewishitem(item.id)} className="cursor-pointer absolute left-[15rem] top-28 fa-solid fa-x"></i>
                        <div className="flex flex-col items-center gap-1 mt-5">
                            <p>{item.title}</p>
                            <p className="font-semibold">Rs. {Math.round(item.price*100)}</p>
                        </div>

                        <div className="flex items-center justify-center text-pink-600 mt-6 border-t border-gray-400">
                            <p onClick={() => addtocart(item)} className="font-semibold cursor-pointer">MOVE TO BAG</p>
                        </div>

                    </div>
                ))}
            </div>
        </div>
        </>
    )
}
export default Wishlist