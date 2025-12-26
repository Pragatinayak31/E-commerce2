import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { removeItem } from "../Features/CartSlice";

const AddToCart = () => {
    const dispatch = useDispatch()
  const { items } = useSelector((state) => state.cart);

  const handleremove = (data)=>{
    dispatch(removeItem(data));
    toast.success("Item remove successfully")

  }
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>
      {items.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <div className="grid gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-lg p-6 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.images?.[0]}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div>
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-gray-600">${item.price}</p>
                </div>
              </div>
              <button
                onClick={() => handleremove(item)}
                className="text-red-500 font-medium hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddToCart;
