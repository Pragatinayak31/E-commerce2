import React, { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { FaUser, FaShoppingCart } from "react-icons/fa";
import { NavLink, Outlet } from "react-router-dom";
import Search from "../Component/Search";
import { useNavigate, useParams } from "react-router";
import { useSelector } from "react-redux";

const HomeLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const { id } = useParams();

  const {items} = useSelector((state) => state.cart);

  const navigate = useNavigate();


  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-gray-900 text-white shadow-md fixed top-0 left-0 w-full z-30">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
       
          <div className="flex items-center gap-3">
            <CiMenuBurger
              onClick={() => setMenuOpen(true)}
              className="text-2xl cursor-pointer hover:text-yellow-400 transition"
            />
            <h1 className="text-2xl font-bold tracking-wide">
              Street<span className="text-yellow-400">Fashion</span>
            </h1>
          </div>

       
          <div className="hidden md:flex flex-1  justify-center max-w-md mx-6  w-300">
            <Search />
          </div>

         
          <div className="flex items-center gap-6 text-xl">
           
            <div
              onClick={() => {
                navigate(`/home/products/cart/${id}`);
              }}
              className="relative mr-50"
            >
              <FaShoppingCart className="cursor-pointer hover:text-yellow-400 transition " />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-yellow-400 text-gray-900 text-xs font-semibold px-1.5 rounded-full">{items.length}</span>
              )}
            </div>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 z-10 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMenuOpen(false)}
      ></div>

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-gray-800 text-white shadow-2xl transform transition-transform duration-300 z-20 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
          <h2 className="text-xl font-semibold tracking-wide">Categories</h2>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-2xl hover:text-yellow-400"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-2 mt-4 px-4 text-lg font-medium">
          {[
            { path: "/home", name: "🏠 Home" },
            { path: "/home/women", name: "👗 Women" },
            { path: "/home/men", name: "👕 Men" },
            { path: "/home/accessories", name: "💍 Accessories" },
            { path: "/home/beauty", name: "💄 Beauty" },
            { path: "/home/shoes", name: "👟 Shoes" },
            { path: "/home/bags", name: "👜 Bags" },
          ].map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                ` px-4 py-2  transition duration-200 ${
                  isActive
                    ? " hover:bg-gray-300 text-white-900 hover:text-red-500 font-semibold"
                    : "hover:bg-gray-700 hover:text-yellow-400"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div>
          <button
            onClick={() => navigate("/")}
            className="px-5 py-2  text-red-500 rounded-md font-medium hover:bg-red-500 hover:text-white transition-all ml-10"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 mt-20 p-6 bg-gray-100">
        <div className="bg-white shadow-md rounded-xl p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default HomeLayout;
