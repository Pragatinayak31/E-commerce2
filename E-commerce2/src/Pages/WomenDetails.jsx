import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { axiosInstance } from "../config/AxiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { addItems } from "../Features/CartSlice";

const WomenDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [details, setDetails] = useState({});
  const [img, setImg] = useState(null);

  const navigate = useNavigate();

  const fetchDetails = async () => {
    try {
      let res = await axiosInstance.get(`https://dummyjson.com/products/${id}`);
      if (res) {
        setDetails(res.data);
        setImg(res.data.images?.[0]);
      }
    } catch (error) {
      console.log("Error in finding details...", error);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  return (
    <div className="w-full min-h-screen p-10 bg-gray-50">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div className="w-full h-[400px] p-5 rounded-2xl shadow-lg bg-white hover:shadow-2xl transition-transform hover:scale-105">
            <img
              className="w-full h-full object-contain"
              src={img}
              alt={details.title}
            />
          </div>

          <div className="flex justify-center gap-6">
            {details.images?.slice(0, 4).map((imgs, i) => (
              <div
                key={i}
                className={`w-24 h-24 rounded-xl shadow-lg bg-white hover:shadow-2xl transition-transform hover:scale-105 cursor-pointer ${
                  imgs === img ? "ring-4 ring-gray-900" : ""
                }`}
                onClick={() => setImg(imgs)}
              >
                <img
                  className="w-full h-full object-contain rounded-xl"
                  src={imgs}
                  alt={`Product ${i}`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-lg p-8 space-y-6">
          <h1 className="text-3xl font-semibold text-gray-900 border-b pb-3">
            Product Details
          </h1>

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {details.title}
            </h2>
            <h3 className="text-lg text-green-600 mt-2 font-semibold">
              ${details.price}
            </h3>
            <p className="text-yellow-500 font-medium mt-1">
              ⭐ {details.rating}
            </p>
          </div>

          <p className="text-gray-600 leading-relaxed">
            This is a beautiful women’s outfit made with high-quality fabric,
            perfect for any occasion. Soft, elegant, and stylish.
          </p>

          <div className="bg-red-500 text-white px-4 py-2 rounded-md w-fit font-semibold">
            {details.discountPercentage}
          </div>

          <div className="flex flex-wrap gap-4 mt-5">
            <button
              onClick={() => { 
                dispatch(addItems(details));
              }}
              className="px-6 py-2 rounded-lg bg-pink-600 hover:bg-pink-700 text-white font-semibold transition-all shadow-md"
            >
              Add to Cart
            </button>
            <button onClick={() => navigate(`/home/products/buy/${id}`)}className="px-6 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold transition-all shadow-md">
              Buy Now
            </button>
            <button
              onClick={() => navigate("/home/women")}
              className="px-6 py-2 rounded-lg bg-gray-400 hover:bg-gray-500 text-white font-semibold transition-all shadow-md"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>

      <div className="mt-16 bg-white p-8 rounded-2xl shadow-lg space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 border-b pb-2">
          Additional Information
        </h2>
        <p className="text-green-600 font-medium">
          ✅ {details.availabilityStatus}
        </p>
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Return Policy</h3>
          <p className="text-gray-600">
            Easy 7-day return policy if the product is unused and in original
            packaging.
          </p>
        </div>
        <div className="flex flex-wrap gap-10 mt-3 text-gray-700">
          <h3>Stock: {details.stock}</h3>
          <h3>Warranty: 6 months</h3>
        </div>
      </div>

      <div className="mt-16 bg-white p-8 rounded-2xl shadow-lg space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900 border-b pb-2">
          Customer Reviews
        </h2>

        {[1, 2].map((review) => (
          <div
            key={review}
            className="border-b pb-4 mb-4 last:border-none last:pb-0"
          >
            <h3 className="font-bold text-lg text-gray-800">
              Reviewer Name #{review}
            </h3>
            <p className="text-gray-600 italic">
              “Great quality and fast delivery!”
            </p>
            <p className="text-sm text-gray-400">Date: 2025-10-27</p>
            <p className="text-yellow-500 mt-1">⭐ 5 / 5</p>
            <p className="text-sm text-gray-500 mt-1">reviewer@email.com</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WomenDetails;
