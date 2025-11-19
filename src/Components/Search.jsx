import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Search({ products }) {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q")?.toLowerCase();
  const navigate = useNavigate();

  if (!query || query.trim() === "") {
    return <div className="p-4 text-gray-500">Start typing to search...</div>;
  }

  const uniqueProducts = Array.from(new Map(products.map(p => [p.id, p])).values());

  const filtered = uniqueProducts.filter((p) => {
    const brand = p.brand?.toLowerCase() || "";
    const title = p.title?.toLowerCase() || "";
    const q = query.toLowerCase();

    return brand.includes(q) || title.includes(q);
  });

  return (
    <>
      {filtered.length === 0 ? (
        <div className="p-4 text-gray-500">No items found.</div>
      ) : (
        <div className="p-6 flex flex-wrap gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/products/${item.id}`)}
              className="cursor-pointer w-[15rem] h-[25rem] p-5 rounded-md bg-white shadow-md transition-transform duration-300 hover:scale-105"
            >
              <img src={item.thumbnail} alt={item.title} className="h-[15rem]" />
              <div className="flex flex-col items-center gap-1 mt-5">
                <p>{item.title}</p>
                <p className="font-semibold">Rs. {Math.round(item.price * 100)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default Search;
