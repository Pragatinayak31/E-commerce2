import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    const wordval = search.trim().toLowerCase();

    if (wordval === "women") {
      navigate("/home/women");
    } else if (wordval === "men") {
      navigate("/home/men");
    } else if (wordval === "shoes") {
      navigate("/home/shoes");
    } else if (wordval === "beauty") {
      navigate("/home/beauty");
    } else if (wordval === "bags" || wordval === "bag") {
      navigate("/home/bags");
    } else if (wordval === "accessories" || wordval === "accessory") {
      navigate("/home/accessories");
    } 
    else if (wordval === "home" || wordval === "Home") {
      navigate("/home");}
    else {
      alert("❌No matching category found!");
    }

    setSearch("");
  };
  return (
    <div className="flex items-center  p-2 ">
      <form action="" onSubmit={handleSearch} className="flex gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search"
          className="w-100 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </form>
    </div>
  );
};

export default Search;
