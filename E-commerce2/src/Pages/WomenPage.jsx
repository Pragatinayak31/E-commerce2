import React from "react";
import { fetchWomenData } from "../hook/WomenHook";
import WomenCard from "./WomenCard";

const WomenPage = () => {
  let { data, ispending } = fetchWomenData();

  console.log(data);

  if (ispending) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg">
        Loading product details...
      </div>
    );
  }

  return (
    <div>
      {data && data.length > 0 ? (
        data.map((elem) => <WomenCard key={elem.id} elem={elem} />)
      ) : (
        <p>No Product Found...</p>
      )}
    </div>
  );
};

export default WomenPage;
