import { createSlice } from "@reduxjs/toolkit";

//for stored in Local Storage
let savedCart = JSON.parse(localStorage.getItem("myCart")) ||[]

export const cartSlice = createSlice({

  name: "myCart",
  initialState: savedCart,
  reducers: {
    AddItem : (state, action)=>{
       let existitem = state.find((item)=> item.id === action.payload.id)

       if(existitem){
       let newstr = state.map((item)=>item.id === action.payload.id?{...item, qty:item.qty+1}:item)

       localStorage.setItem("myCart", JSON.stringify(newstr))
       return newstr
       }else{

           state.push(action.payload)
            localStorage.setItem("myCart", JSON.stringify(state));
        }
        
    },

    RemoveItem : (state, action)=>{
      let newstr =  state.filter((items)=> items.id !== action.payload)
      localStorage.setItem("myCart", JSON.stringify(newstr))
      return newstr
    },

    IncrementItem : (state, action)=>{
      let newstr = state.map((item)=>item.id === action.payload.id?{...item, qty:item.qty+1}:item)
      localStorage.setItem("myCart", JSON.stringify(newstr))
      return newstr
    },

   DecrementItem : (state, action)=>{
  let item = state.find((items)=> items.id === action.payload.id)

  if(item && item.qty >1){
     item.qty -= 1
  }
  localStorage.setItem("myCart", JSON.stringify(state))
}

  },
});

export const {AddItem, RemoveItem, IncrementItem,DecrementItem} = cartSlice.actions;

export default cartSlice.reducer;
