import { useState } from "react";
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Oversized Wool Coat",
    category: "Outerwear",
    price: 8995,
    image:
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
    colors: ["#e5dfd3", "#a69b8d"],
    label: "New Arrival",
  },
  {
    id: 2,
    name: "Double-Faced Jacket",
    category: "Outerwear",
    price: 6995,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
    colors: ["#8d5b4c", "#292824"],
  },
  {
    id: 3,
    name: "Silk Relaxed Shirt",
    category: "Shirts",
    price: 3295,
    image:
      "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85",
    colors: ["#f5f2eb", "#b7a994"],
  },
  {
    id: 4,
    name: "Merino Ribbed Knit",
    category: "Knitwear",
    price: 2995,
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
    colors: ["#292824", "#d8d0c3"],
  },
];

const categories = [
  "All",
  "Outerwear",
  "Knitwear",
  "Shirts",
  "Tailoring",
  "Trousers",
  "Accessories",
];

const CategorySection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((item) => item.category === activeCategory);

  const displayedProducts =
    filteredProducts.length > 0 ? filteredProducts : products;

  return (
    <section id="collections" className="bg-[#f5f2eb] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-10 lg:gap-14 items-start">
          {/* Category Sidebar */}
          <aside className="lg:sticky lg:top-24">
            <p className="text-[10px] uppercase tracking-[2.5px] text-[#77736d] mb-2">
              Curated Edit
            </p>
            <h2 className="text-2xl md:text-[26px] text-[#292824] mb-6 md:mb-8">
              Shop by Category
            </h2>

            <div className="flex flex-row flex-wrap lg:flex-col gap-x-6 gap-y-3">
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`text-left text-xs tracking-wide transition-colors ${
                      isActive
                        ? "text-[#292824] font-medium underline underline-offset-4"
                        : "text-[#77736d] hover:text-[#292824]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="inline-block mt-8 text-[10px] font-medium uppercase tracking-[2px] text-[#292824] border-b border-[#292824] pb-1 hover:opacity-60 transition-opacity"
            >
              View All Pieces
            </button>
          </aside>

          {/* Product Grid */}
          <div>
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#e4ded2]">
              <span className="text-xs text-[#77736d]">
                {activeCategory === "All"
                  ? "Featured Essentials"
                  : activeCategory}
              </span>
              <span className="text-[11px] uppercase tracking-[1.5px] text-[#77736d]">
                {displayedProducts.length}{" "}
                {displayedProducts.length === 1 ? "Piece" : "Pieces"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-10">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
