import React, { createContext, useState } from 'react'
import { food_items } from '../food'

export const dataContext = createContext()
const userContext = ({children}) => {
 
    let [input, setInput] = useState("")
    let [showCart,setShowCart ] = useState(false)
  let [category, setCategory] = useState(food_items)

    let data = {
   input,
    setInput,
    category,
     setCategory,
     showCart,
     setShowCart
    }
  return (
    <div>
        <dataContext.Provider value={data}>
{children}
</dataContext.Provider>
    </div>
  )
}

export default userContext