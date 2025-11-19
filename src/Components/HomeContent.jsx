import React, { useEffect, useState } from "react";
import axios from "axios"
import image from "../assets/images/image.png"
import banner from "../assets/images/myntra_banner.jpg"
import watch from "../assets/images/watch_logo.jpg"
import shoes from "../assets/images/shoe_banner.png"
import jewels from "../assets/images/Jewellary_logo.jpg"
import men from "../assets/images/mens_wear.jpg"
import women from "../assets/images/womens_wear.jpg"
import bags from "../assets/images/bag.png"
import perfume from "../assets/images/perfume.jpg"
import sunglasses from "../assets/images/sunglasses.jpg"
import { useNavigate } from "react-router-dom";
function HomeContent() {
    const [items,setitems] =  useState([])

    const navigate = useNavigate()
    return (
        <>
            <div className="w-full h-full p-5 bg-gray-100">
               <div className="flex justify-center">
                <img src={image} className="h-[12rem]" />
               </div>

               <div className="mt-[2rem]">
                <img src={banner} className="w-full h-[25rem]" />
               </div>
               <div className="flex justify-center mt-3">
                <p className="text-4xl"><strong>CATEGORIES</strong></p>
               </div>
               <div className="flex flex-wrap gap-[2rem] mt-2 justify-center">
                <div onClick={() => navigate("/watches")} className="h-[12rem] w-[12rem] bg-white rounded-md shadow-md flex justify-center relative cursor-pointer transition-transform duration-300 hover:scale-110">
                    <img src={watch} className="h-full w-full" />
                    <p className="absolute text-white text-lg font-semibold drop-shadow-lg bg-black/60 h-full w-full flex justify-center items-center">
                        Watches
                    </p>
                </div> 
                <div onClick = {() => navigate("/shoes")} className="h-[12rem] w-[12rem] bg-white rounded-md shadow-md flex justify-center relative cursor-pointer transition-transform duration-300 hover:scale-110">
                    <img src={shoes} className="h-full w-full" />
                    <p className="absolute text-white text-lg font-semibold drop-shadow-lg bg-black/60 h-full w-full flex justify-center items-center">
                        Shoes
                    </p>
                </div>
                <div onClick = {() => navigate("/womenswear")} className="h-[12rem] w-[12rem] bg-white rounded-md shadow-md flex justify-center relative cursor-pointer transition-transform duration-300 hover:scale-110">
                    <img src={women} className="h-full w-full" />
                    <p className="absolute text-white text-lg font-semibold drop-shadow-lg bg-black/60 h-full w-full flex justify-center items-center">
                        Women's Wear
                    </p>
                </div>
                <div onClick = {() => navigate("/menswear")} className="h-[12rem] w-[12rem] bg-white rounded-md shadow-md flex justify-center relative cursor-pointer transition-transform duration-300 hover:scale-110">
                    <img src={men} className="h-full w-full" />
                    <p className="absolute text-white text-lg font-semibold drop-shadow-lg bg-black/60 h-full w-full flex justify-center items-center">
                        Men's wear
                    </p>
                </div>
                <div onClick = {() => navigate("/jewels")} className="h-[12rem] w-[12rem] bg-white rounded-md shadow-md flex justify-center relative cursor-pointer transition-transform duration-300 hover:scale-110">
                    <img src={jewels} className="h-full w-full" />
                    <p className="absolute text-white text-lg font-semibold drop-shadow-lg bg-black/60 h-full w-full flex justify-center items-center">
                        Jewellery
                    </p>
                </div>
                <div  onClick = {() => navigate("/bags")} className="h-[12rem] w-[12rem] bg-white rounded-md shadow-md flex justify-center relative cursor-pointer transition-transform duration-300 hover:scale-110">
                    <img src={bags} className="h-full w-full" />
                    <p className="absolute text-white text-lg font-semibold drop-shadow-lg bg-black/60 h-full w-full flex justify-center items-center">
                        Bags
                    </p>
                </div>
                <div onClick = {() => navigate("/perfumes")} className="h-[12rem] w-[12rem] bg-white rounded-md shadow-md flex justify-center relative cursor-pointer transition-transform duration-300 hover:scale-110">
                    <img src={perfume} className="h-full w-full" />
                    <p className="absolute text-white text-lg font-semibold drop-shadow-lg bg-black/60 h-full w-full flex justify-center items-center">
                        Perfumes
                    </p>
                </div>
                <div onClick = {() => navigate("/glasses")} className="h-[12rem] w-[12rem] bg-white rounded-md shadow-md flex justify-center relative cursor-pointer transition-transform duration-300 hover:scale-110">
                    <img src={sunglasses} className="h-full w-full" />
                    <p className="absolute text-white text-lg font-semibold drop-shadow-lg bg-black/60 h-full w-full flex justify-center items-center">
                        Sunglasses
                    </p>
                </div>
               </div>
            </div>
        </>
    );
}

export default HomeContent;