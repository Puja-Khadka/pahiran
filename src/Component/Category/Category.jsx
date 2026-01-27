import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";

function Category() {
  const { id } = useParams();
  const categories = [
    { name: "Men cloths", slug: "men" },
    { name: "Women cloths", slug: "women" },
    { name: "Traditional cloths", slug: "traditional" },
  ];
  const [product, setProduct] = useState([]);
  useEffect(() => {
    let url = "";
    

    if (id === "men") {
      url = "https://fakestoreapi.com/products/category/men%27s%20clothing";
      
      fetch(url)
        .then((res) => res.json())
        .then((data) => setProduct(data));
    } else if (id === "women") {
      url = "https://fakestoreapi.com/products/category/women%27s%20clothing";
      fetch(url)
        .then((res) => res.json())
        .then((data) => setProduct(data));
    } else if (id === "traditional") {
      url = "https://mocki.io/v1/70933d6b-52f9-466f-acd2-4849fcddbdde";
      fetch(url)
        .then((res) => res.json())
        .then((data) => setProduct(data.products));
    }
  }, [id]);
  return (
    <>
      <section className="container mx-auto mt-5 px-4">
        <div className="flex flex-col md:flex-row gap-5 md:gap-10 ml-0 md:ml-5">
          <aside className="w-full md:w-1/4 bg-amber-950 md:sticky md:top-5">
            <ul className="space-y-5 font-semibold">
              {categories.map((a) => (
                <li key={a.slug}>
                  <NavLink
                    to={`/category/${a.slug}`}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded transition text-amber-700 ${
                        isActive
                          ? "bg-orange-100 text-amber-700"
                          : "hover:bg-gray-100"
                      }`
                    }
                  >
                    {a.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </aside>

          <div className="shadow flex flex-wrap gap-5 md:gap-10 w-full">
            {product.map((item) => (
              <div
                key={item.id}
                className="w-full sm:w-1/2 md:w-64 p-4 rounded shadow-md"
              >
                <div className="w-full h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-bold mt-2 text-sm">{item.title}</h3>
                <p className="text-gray-600">Price: ${item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Category;
