import React from "react";
import { useNavigate } from "react-router-dom";

const BuyCard = () => {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 relative">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Complete Your Purchase
        </h2>
        <form className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
        
            className="w-full p-2 border rounded-lg"
            required
          />
          <input
            type="number"
            name="number"
            placeholder="Mobile Number"
           
            className="w-full p-2 border rounded-lg"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
          
            className="w-full p-2 border rounded-lg"
          />
          <textarea
            name="address"
            placeholder="Full Address"
           
            className="w-full p-2 border rounded-lg"
            required
          ></textarea>
          <input
            type="number"
            name="pincode"
            placeholder="Pincode"
            
            className="w-full p-2 border rounded-lg"
            required
          />

          <div className="flex items-center justify-between">
            <label className="font-semibold">Payment Method:</label>
            <select name="payment" value="" className="p-2 border rounded-lg">
              <option value="COD">Cash on Delivery</option>
              <option value="UPI">UPI</option>
              <option value="Card">Credit/Debit Card</option>
            </select>
          </div>

          <div className="flex justify-between mt-6">
            <button
              type="submit"
              className="px-5 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
            >
              Confirm Order
            </button>
            <button
              type="button"
            //   onClick={() => navigate(`/home/women/details/${elem.id}`)}
              className="px-5 py-2 bg-gray-400 text-white rounded-lg font-semibold hover:bg-gray-500"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BuyCard;
