import React, { useState } from "react";
import Heading from "../Heading/Heading";
import products from "../ProductList/ProductList";
import Cards from "../Cards/Cards";
import { Link } from "react-router-dom";
import { useSearch } from "../../context/SearchContext";

const Products = () => {
  const Categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTab, setActiveTab] = useState("All");
  const { searchQuery } = useSearch();

  let filteredItems = products.filter((item) => {
    const matchesCategory = activeTab === "All" || item.category === activeTab;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderCards = filteredItems.slice(0, 8).map((product) => {
    return (
      <Cards
        key={product.id}
        product={product}
      />
    );
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-10 md:py-12 lg:py-15">
        <Heading highlight="Our" heading="Products" />

        {/*Tabs*/}
        <div className="flex flex-wrap gap-3 justify-center mt-8 md:mt-10">
          {Categories.map((Category) => {
            return (
              <button
                key={Category}
                className={`px-4 md:px-5 py-2 text-sm md:text-lg rounded-lg cursor-pointer
                ${activeTab === Category
                    ? "bg-gradient-to-b from-orange-400 to-orange-500 text-white"
                    : "bg-zinc-100"
                  }`}
                onClick={() => setActiveTab(Category)}
              >
                {Category}
              </button>
            );
          })}
        </div>

        {/*product Listing*/}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-9 mt-12 md:mt-16 lg:mt-20">
          {renderCards}
        </div>

        <div className="mt-8 md:mt-10 mx-auto w-fit">
          <Link to="/allproducts" className="bg-gradient-to-b from-orange-500 to-orange-400
              text-white px-8 py-3 rounded-lg md:text-lg text-md 
                hover:scale-105 hover:to-orange-600  transition-all duration-300 cursor-pointer">View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
