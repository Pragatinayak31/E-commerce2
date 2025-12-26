import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const Login = ({ setToggle }) => {
  const { handleSubmit, reset, register } = useForm();
  const navigate = useNavigate();

  const LoginSubmit = (data) => {
    const storage = JSON.parse(localStorage.getItem("user"));

    if (!storage) {
      toast.error("You are not Registered...");
      navigate("/");
    }

    const { password, username } = storage;

    if (username === data.username && password === data.password) {
      navigate("/home");
      toast.success("You Log in successfully...");
      reset();
    }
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
            Login to enter the{" "}
            <span className="text-white-400 font-semibold">
              Street-Fashion-Show
            </span>
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={(handleSubmit(LoginSubmit))} className="space-y-5">
          <div>
            <input
            {...register("username", {required:true})}
              type="text"
              placeholder="Username"
              className="w-full px-4 py-2 bg-gray-800 text-white placeholder-gray-400 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
          </div>
          <div>
            <input
            {...register("password", {required:true})}
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 bg-gray-800 text-white placeholder-gray-400 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-2 rounded-lg shadow-md transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6 text-gray-400 text-sm">
          <p>
            Don’t have an account?{" "}
            <span
              className="text-yellow-400 hover:underline cursor-pointer"
              onClick={() => setToggle(true)}
            >
              Register here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
