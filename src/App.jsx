import React, { useContext, useState } from "react";
import Nav from "./components/Nav";
import categories from "./Categories";
import { food_items } from "./food";
import Card from "./components/Card";
import { dataContext } from "./context/userContext";
import { RxCross2 } from "react-icons/rx";
import Card2 from "./components/Card2";
import { useSelector } from "react-redux";

const App = () => {
  let { category, setCategory, input, showCart, setShowCart } =
    useContext(dataContext);
  function filter(categories) {
    if (categories === "All") {
      setCategory(food_items);
    } else {
      let newList = food_items.filter(
        (item) => item.food_category === categories.toLowerCase()
      );
      setCategory(newList);
    }
  }

  let item = useSelector((state) => state.myCart);

  let subtotal = item.reduce((total, count) => {
    return total + count.qty * count.price;
  }, 0);
  let delivery_fee = 20;
  let taxes = (subtotal * 0.5) / 100;
  let total = Math.floor(subtotal + delivery_fee + taxes);

console.log(total)

  return (
    <div className="w-[99.9%] m-auto flex flex-col items-center min-h-screen bg-slate-200">
      <Nav />

      {!input ? (
        <div className="flex justify-center items-center gap-5 w-full flex-wrap">
          {categories.map((item, index) => {
            return (
              <div
                key={index}
                onClick={() => filter(item.name)}
                className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] text-gray-600 rounded-lg font-semibold shadow-2xl hover:bg-green-200 transition-all cursor-pointer duration-200"
              >
                {item.icon}
                {item.name}
              </div>
            );
          })}
        </div>
      ) : null}

      <div className="w-full flex flex-wrap gap-7 justify-center items-center pt-9 pb-8 overflow-hidden">
        {category.length>1? 
        category.map((item, index) => {
          return (
            <Card
              key={index}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              type={item.food_type}
              id={item.id}
            />
          );
        }):<div className="text-2xl text-green-500 text-center font-semibold">
          No Dish Found
          </div>}
       
      </div>

      <div
        className={`w-screen md:w-[40vw] h-full overflow-auto flex flex-col items-center bg-white fixed right-0 shadow-xl p-6 transition-all duration-600  ${
          showCart === true ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex justify-between w-full items-center">
          <span className="text-[18px] text-green-400 font-semibold">
            Order Itemd
          </span>
          <RxCross2
            onClick={() => setShowCart(false)}
            className="cursor-pointer w-[30px] h-[30px] font-semibold text-green-400 hover:text-gray-600"
          />
        </header>
         
         {item.length >0 ? <>
        <div className="flex flex-col w-full mt-9 gap-8">
          {item.map((items, index) => {
            return (
              <Card2
                key={index}
                name={items.name}
                image={items.image}
                price={items.price}
                id={items.id}
                qty={items.qty}
              />
            );
          })}
        </div>

        <div className="w-full border-t-2 border-b-2 border-gray-400 mt-7 p-8 flex flex-col gap-4">
          <div className="w-full flex justify-between items-center">
            <span className="text-lg font-semibold">Sub-Total</span>
            <span className="text-green-400 text-lg font-semibold">Rs {subtotal}/-</span>
          </div>
          <div className="w-full flex justify-between items-center">
            <span className="text-lg font-semibold">Delivery-Fee</span>
            <span className="text-green-400 text-lg font-semibold">Rs {delivery_fee}/-</span>
          </div>
          <div className="w-full flex justify-between items-center">
            <span className="text-lg font-semibold">Taxes</span>
            <span className="text-green-400 text-lg font-semibold">Rs {taxes}/-</span>
          </div>
        </div>

        <div className="w-full flex justify-between items-center p-9">
            <span className="text-2xl font-semibold">Total</span>
            <span className="text-green-400 text-2xl font-semibold">Rs {total}/-</span>
          </div>

          <button  className='w-[80%] bg-green-500 p-3 rounded-lg cursor-pointer text-white hover:bg-green-400 transition-all shadow-lg'>
            Place Order
          </button>
           </>:<div className="text-center text-2xl text-green-500 font-semibold mt-20">
            Empty Cart
            </div>}
         
      </div>
    </div>
  );
};

export default App;
