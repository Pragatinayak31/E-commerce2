import React from "react";

const Pic = () => {
  const boxesDetails = [
    {
      img: "https://cdn.streetstylestore.com/2/9/9/4/6/7/299467-vertical_default.webp",
      name: "Shoes",
    },
    {
      img:"https://cdn.streetstylestore.com/3/1/1/6/4/1/311641-sss_vertical.webp",
      name: "Clothings",
    },
    {
      img:"https://cdn.streetstylestore.com/2/2/7/2/8/4/227284-sss_vertical.webp",
      name: "Bags",
    },
    {
      img:"https://cdn.streetstylestore.com/3/0/2/7/3/9/302739-sss_vertical.webp",
      name: "Pants",
    },
    {
      img:"https://images-static.nykaa.com/media/catalog/product/0/3/0346ac5BEAAR00000002_e2.jpg",
      name: "Beauty",
    },
    {
      img:"https://cdn.streetstylestore.com/2/2/5/7/5/1/225751-sss_vertical.webp",
      name: "Men",
    },
  ];

  return (
    <>
      {boxesDetails.map((box, index) => (
        <div
          key={index}
          className="w-70 h-80 bg-white rounded shadow-lg hover:shadow-2xl transition-transform hover:scale-105 p-2 flex flex-col items-center"
        >
          <div className="w-full h-full overflow-hidden rounded-lg">
            <img
              className="w-full h-full object-cover"
              src={box.img}
              alt={box.name}
            />
          </div>
          <h2 className="text-gray-800 font-semibold mt-2 text-lg">
            {box.name}
          </h2>
        </div>
      ))}
    </>
  );
};

export default Pic;
