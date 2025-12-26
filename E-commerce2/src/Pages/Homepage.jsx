import React from "react";
import Pic from "../Component/Pic";

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen ">
      {/* Top Banner or Hero Section */}
      <section className=" mx-auto text-center mb-12 px-6">
        <div className="mt-3 flex justify-center gap-5">
          <Pic />
        </div>
      </section>

      {/* Fashion Gallery Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Image 1 */}
          <div className="col-span-1 row-span-2 overflow-hidden rounded-2xl shadow-lg relative group">
            <img
              src="https://cdn.streetstylestore.com/3/1/1/6/2/7/311627-sss_vertical.webp"
              alt="Fashion 1"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <p className="text-white font-semibold text-lg">Street Style</p>
            </div>
          </div>

          {/* Image 2 */}
          <div className="col-span-1 row-span-1 overflow-hidden rounded-2xl shadow-lg relative group">
            <img
              src="https://cdn.streetstylestore.com/2/4/6/4/1/8/246418-sss_vertical.webp"
              alt="Fashion 2"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <p className="text-white font-semibold text-lg">Classic Fit</p>
            </div>
          </div>

          {/* Image 3 */}
          <div className="col-span-1 row-span-1 overflow-hidden rounded-2xl shadow-lg relative group">
            <img
              src="https://imgs.search.brave.com/_nF_q5pNwNtMb_mU2xn6J7nZMLbxwVOnHLYu78AFkVY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YnJpbmdpdG9ubGlu/ZS5pbi91cGxvYWRz/LzIvMi80LzUvMjI0/NTY1MzAvZHNjMDc2/MzFfb3JpZy5qcGc"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <p className="text-white font-semibold text-lg">Casual Look</p>
            </div>
          </div>

          {/* Image 4 */}
          <div className="col-span-1 row-span-2 overflow-hidden rounded-2xl shadow-lg relative group">
            <img
              src="https://imgs.search.brave.com/zPk9xNo0ZFYBnmaFZYmhAKIVae2UnHyRgRWT2lnYWOY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YnJpbmdpdG9ubGlu/ZS5pbi91cGxvYWRz/LzIvMi80LzUvMjI0/NTY1MzAvZHNjMDgz/NDdfb3JpZy5qcGc"
              alt="Fashion 4"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <p className="text-white font-semibold text-lg">New Arrival</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-16 text-center">
        <button className="bg-gray-900 hover:bg-gray-600 text-white font-semibold px-8 py-3 rounded-full shadow-md transition-all">
          Explore Collection →
        </button>
      </section>
    </div>
  );
};

export default Home;
