import React, { use } from "react";
import { useForm } from "react-hook-form";
import {  useDispatch } from "react-redux";
import { addUser } from "../Features/AuthSlice";
import { toast } from "react-toastify";
import {  useNavigate } from "react-router";

const Register = ({ setToggle }) => {
  const { handleSubmit, reset, register } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formSubmit = (data) => {
    dispatch(addUser(data));
    navigate("/");
    toast.success("You Register Successfully...");
    reset();
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-6">
      <div className="bg-gray-950/70 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-2xl p-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-white-400 tracking-wide">
            Welcome to Street-Fashion
          </h1>
          <p className="text-gray-300 mt-2">
            Register now to join the{" "}
            <span className="text-white-400 font-semibold">
              Street-Fashion-Show
            </span>
          </p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit(formSubmit)} className="space-y-4">
          <input
          {...register("firstname" ,{required:true} )} 
            type="text"
            placeholder="Your First Name"
            className="w-full px-4 py-2 bg-gray-800 text-white placeholder-gray-400 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
          <input
          {...register("lastname" ,{required:true} )} 
            type="text"
            placeholder="Your Last Name"
            className="w-full px-4 py-2 bg-gray-800 text-white placeholder-gray-400 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
          <input
          {...register("username" ,{required:true} )} 
            type="text"
            placeholder="Username"
            className="w-full px-4 py-2 bg-gray-800 text-white placeholder-gray-400 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
          <input
          {...register("password" ,{required:true} )} 
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 bg-gray-800 text-white placeholder-gray-400 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-2 rounded-lg shadow-md transition"
          >
            Register
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6 text-gray-400 text-sm">
          <p>
            Already have an account?{" "}
            <span
              className="text-yellow-400 hover:underline cursor-pointer"
              onClick={() => setToggle(false)}
            >
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
