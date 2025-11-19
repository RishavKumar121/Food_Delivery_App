import React from "react";
import { RiDeleteBin5Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { DecrementItem, IncrementItem, RemoveItem } from "../redux/cartSlice";
  import {  toast } from 'react-toastify';


const Card2 = ({name, image,price,id,qty}) => {

    let dispatch = useDispatch()

  return (
    <div className="w-full h-[150px] md:h-[120px] p-2 shadow-lg flex justify-between ">
      {/* left */}
      <div className="w-[60%] h-full  flex gap-5">
        <div className="w-[60%] h-full overflow-hidden rounded-lg">
          <img src={image} alt="" className="object-cover " />
        </div>

        <div className="w-[40%] h-full flex flex-col gap-3">
          <div className="md:text-lg text-md text-gray-600 font-semibold">{name}</div>
          <div className="w-[110px] h-[50px] bg-slate-400 flex rounded-lg shadow-lg overflow-hidden border-2 border-green-400 text-xl">
            <button 
            onClick={()=>dispatch(DecrementItem({id}))}
            className="w-[30%] h-full bg-white flex items-center justify-center cursor-pointer text-green-400 hover:bg-gray-200">-</button>
            <span className="w-[40%] h-full bg-slate-200 flex items-center justify-center text-green-400">{qty}</span>
            <button
            onClick={()=>dispatch(IncrementItem({id}))}
             className="w-[30%] h-full bg-white flex items-center justify-center cursor-pointer text-green-400 hover:bg-gray-200">+</button>
          </div>
        </div>
      </div>

      {/* right */}
      <div className="flex flex-col gap-6 items-end">
            <span className="text-xl text-green-400 font-semibold">Rs {price}/-</span>
            <RiDeleteBin5Line 
            onClick={()=>{dispatch(RemoveItem(id))
              toast.success("Removed Item Successfully")}
            }
            className="w-[30px] h-[30px] text-red-300 cursor-pointer"/>
      </div>
    </div>
  );
};

export default Card2;
