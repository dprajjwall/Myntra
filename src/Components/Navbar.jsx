import React, { use, useState } from "react";
import logo from "../assets/images/logo.png"
import { Link, useNavigate } from "react-router-dom";

function Navbar(){
    const navigate = useNavigate()
    const [query,setquery] = useState("")
    return (
        <>
        <div className="flex p-3 h-[4rem] gap-3 shadow-md">
            <div className="h-[3rem] w-[3rem] flex justify-center items-center">
            <Link to = "/">
              <img src= {logo} alt="logo" />
            </Link>
            </div>

            <div className="flex gap-5  ml-[3rem] items-center w-[25rem]">
                <Link to = "/menswear">Men</Link>
                <Link to = "/womenswear">Women</Link>
                <Link to = "/shoes">Shoes</Link>
                <Link to = "/jewels">Jewellary</Link>
            </div>
            <input type="text" value = {query} onChange={(e) => setquery(e.target.value)} onKeyDown={(e) => {
                if(e.key === "Enter"){
                    navigate(`/search?q=${query}`)
                }
            }} placeholder=" Search for products, brands and more" className="w-[20rem] rounded-sm border-2 border-gray-800 outline-none"/>

            <div className="flex gap-5 ml-[2rem] justify-center items-center">
                    <i onClick = {() => navigate("/cart")} class="fa-solid fa-bag-shopping text-2xl"></i>
                    <i onClick = {() => navigate("/wishlist")} class="fa-solid fa-heart text-2xl"></i>
            </div>

        </div>
        </>
    )
}

export default Navbar