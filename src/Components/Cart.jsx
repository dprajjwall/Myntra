import React, { useState,useEffect } from "react";

function Cart({ cart,deleteitem,placeorder }) {

  const [sum,setsum] = useState(0)
  useEffect(() => {
  const total = cart.reduce((acc, item) => acc + item.price * 100, 0);
  setsum(total);
  }, [cart]);



  return (
    <>
     {cart.length ===0 ?
     (
      <div className="">No Items to display</div>
     )
     :
     (
      <div className="p-6">
      <div className="grid grid-cols-2 gap-x-2">
        <div className="w-full h-screen">
          <div className="w-full h-fit border-gray-200 border-1 rounded-md px-4 py-2">
              <p className="font-semibold text-base"><i class="fa-solid fa-tag"></i> Available Offers</p>
              <ul className="list-disc pl-6 marker:text-gray-600 text-sm text-gray-700 mt-5 leading-relaxed">
                <li><span>10% Instant Discount on IDFC FIRST Bank Debit Card on a min spend of ₹3,000.TCA</span></li>
                <li><span>10% Instant Discount on PNB Credit Card on a min spend of ₹3,000.TCA</span></li>
                <li><span>10% Instant Discount on IDFC FIRST SWYP Credit Card on a min spend of ₹850 (Applicable only on Myntra FWD offer Products).TCA</span></li>
              </ul>
          </div>

          <div className="w-full h-fit border-gray-200 border-1 rounded-md px-4 py-2 mt-8">
            <p className="text-xl font-bold text-gray-700">ITEMS</p>
            <div className="w-full h-fit px-4 py-2 mt-2">
              {cart.map((cart_obj) => (
                <div className="flex items-center gap-9  p-4 mt-8">
                  <img src={cart_obj.thumbnail} alt={cart_obj.thumbnail} className="w-[6rem]"/>
                  <div>
                    <p className="font-semibold text-sm">{cart_obj.brand}</p>
                    <p className="text-xs text-gray-500">{cart_obj.title}</p>
                    <p>Qty</p>
                    <p className="font-bold text-sm">Rs.{cart_obj.price*100}</p>
                    <p className="font-semibold text-xs text-gray-400"><i  class="fa-solid fa-rotate-left"></i> {cart_obj.returnPolicy}</p>
                  </div>
                  <i onClick ={() => deleteitem(cart_obj.id)} className="fa-solid fa-trash mt-[-4rem] ml-[8rem]"></i>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full h-screen">
          <div className="w-full h-fit border-gray-200 border-1 rounded-md px-4 py-2">
            <p className="font-bold text-sm text-gray-700">PRICE DETAILS({cart.length} item)</p>
            <div className=" mt-5 p-4 grid grid-cols-2 gap-x-3">
              <div className="w-full h-fit">
                <p className="font-normal text-sm text-gray-500">Total MRP</p>
                <p className="font-normal text-sm text-gray-500">Platform Fee</p>
               
              </div>
              <div className="w-full h-fit">
                <p className="font-normal text-sm">Rs. {sum}</p>
                <p className="font-normal text-sm ">Rs. 50</p>
              </div>
            </div>
             <div className="flex gap-[13rem] border-t border-gray-300">
              <p className="font-semibold text-sm mt-2 ml-4">Total Price</p>
              <p className="font-semibold text-sm mt-2">Rs. {sum+50}</p>
             </div>
             <div onClick={() => placeorder(item)} className=" cursor-pointer w-[22rem] h-[2rem] rounded-md bg-pink-600 flex items-center justify-center font-semibold text-white mt-8 p-3">Place Order</div>
          </div>

        </div>
      </div>
    </div>
     )
     }
    </>
  );
}

export default Cart;
