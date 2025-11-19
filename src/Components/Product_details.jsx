import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Product_details({addtocart,cart,addwishlist,wishitem}) {
  const { id } = useParams();
  const [item, setItem] = useState(null);



  useEffect(() => {
    axios.get(`https://dummyjson.com/products/${id}`)
      .then((res) => setItem(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!item) return <div className="p-6">Loading...</div>;

  function added() {
    return cart.some((c) => {
      return c.id === item.id
    })
  }

  function wishadded(){
    return wishitem.some((w) => {
      return w.id === item.id
    })
  }

  const cartitem = cart.find(c_item => c_item.id === item.id)
  const itemstock = cartitem ? cartitem.stock : item.stock

  const images = item.images && item.images.length > 0
    ? item.images
    : [item.thumbnail];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex gap-10">

        <div className="flex flex-wrap gap-3 w-[24rem]">
          {images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`thumb-${idx}`}
              className="w-40 h-40 object-cover rounded shadow-md"
            />
          ))}
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{item.title}</h1>
          <p className="text-gray-500 mb-4">{item.brand}</p>

          <p className="text-gray-700 leading-relaxed mb-6">
            {item.description}
          </p>

          <p className="text-3xl font-bold text-pink-600 mb-2">
            ₹{(item.price)*100}
          </p>

          <p className="text-gray-600">Rating: {item.rating} ★</p>
          <p className="text-gray-500">{itemstock} items left</p>

          <div className="flex gap-2 mt-4">
            {added() ? (
              <p className="w-[11rem]  p-3 h-[3rem] text-gray-600 flex justify-center items-center border border-2 rounded-md cursor-pointer">Already Added</p>
            ) : (
              <p onClick={() => addtocart(item)} className="w-[15rem]  p-3 h-[3rem] text-white bg-pink-600 flex justify-center items-center border border-2 rounded-md cursor-pointer">Add To Cart</p>
            )}
            {wishadded()?(
              <p className="w-[11rem]  p-3 h-[3rem] text-gray-600 flex justify-center items-center border border-2 rounded-md cursor-pointer">Already Added</p>
            )
            :
            (
              <p onClick={() => addwishlist(item)} className="w-[11rem]  p-3 h-[3rem] text-gray-600 flex justify-center items-center border border-2 rounded-md cursor-pointer">Wishlist</p>
            )
              
            }
          </div>

          <div className="mt-6">
            <p className="text-xl font-bold">BEST OFFERS<i class="fa-solid fa-tag"></i></p>
            <div className="flex">
              <p className="text-md font-medium">Best Price : </p>
              <p className="text-md font-medium text-orange-300"> Rs.{(item.price)*100 - 100}</p>
            </div>
          </div>
          <div className="mt-6">
           <ul className="list-disc pl-6 marker:text-gray-600 text-sm text-gray-700 leading-relaxed">
            <li>Applicable on: Orders above Rs. 399 (only on first purchase)</li>
            <li>Coupon code: <strong className="text-pink-600">MYNTRASAVE</strong></li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Product_details;
