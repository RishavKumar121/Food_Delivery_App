import React from 'react'
import Image1 from "../assets/image1.jpg"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
  import {  toast } from 'react-toastify';



const Card = ({name, id, image, price, type}) => {

  let dispatch = useDispatch()

 

  return (
    <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 hover:border-2 hover:border-green-300'>
        <div className='w-full h-[60%] overflow-hidden rounded-lg '>
            <img src={image} alt="" className='object-cover '/>
        </div>
        <div className='font-semibold text-2xl'>{name}</div>

        <div className=' w-full flex justify-between'>
            <div className='text-green-500 text-xl font-bold'>Rs {price} /-</div>
            <div className='flex items-center gap-3 text-green-500 justify-center text-lg font-semibold'>{type === "veg"?<LuLeafyGreen />:<GiChickenOven />}<span>{type}</span></div>
        </div>
        <button
        onClick={()=>{dispatch(AddItem({id:id, name:name, image:image, price:price, qty:1}))
        toast.success("Item Added Successfully..")}
      } 
        
         className='w-full bg-green-500 p-3 rounded-lg cursor-pointer text-white hover:bg-green-400 transition-all shadow-lg'>Add To Dish</button>
    </div>
  )
}

export default Card