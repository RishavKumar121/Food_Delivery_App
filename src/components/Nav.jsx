import React, { useContext, useEffect } from "react";
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { dataContext } from "../context/userContext";
import { food_items } from "../food";
import { useSelector } from "react-redux";

function Nav() {

  let item = useSelector((state) =>state.myCart)
  console.log(item)

  let{input, setInput,category, setCategory,showCart,setShowCart} = useContext(dataContext)

  useEffect(()=>{
   let newList =  food_items.filter((item)=> item.food_name.includes(input) || item.food_name.toLowerCase().includes(input))
   setCategory(newList)
  },[input])
  return (
    <div className="w-full h-[100px] px-5 md:px-8 flex justify-between items-center">
      <div className="w-[60px] h-[60px] bg-white flex justify-center items-center shadow-xl rounded-md">
        <MdFastfood className="w-[30px] h-[30px] text-green-500" />
      </div>

      <form
      onSubmit={(e)=>e.preventDefault()}
        action=""
        className="flex w-[60%]  h-[60px] bg-white items-center gap-5 px-5 rounded-md shadow-md"
      >
        <IoSearch className="w-5 h-5 text-green-500" />
        <input
          type="text"
          value={input}
          onChange={(e)=>setInput(e.target.value)}
          placeholder="Search here...."
          className="w-full outline-none text-[20px]"
        />
      </form>

      <div
      onClick={()=>setShowCart(true)}
       className=" relative w-[60px] h-[60px] cursor-pointer bg-white flex justify-center shadow-xl items-center rounded-md">
        <LuShoppingBag className="w-[30px] h-[30px] text-green-500" />
        <span className="absolute top-0 right-2 text-green-500 font-bold">
          {item.length}
        </span>
      </div>
    </div>
  );
}

export default Nav;
