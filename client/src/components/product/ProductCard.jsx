import { useState } from "react";
import { Heart } from "lucide-react";

const ProductCard = ({ product }) => {
  const [wishlisted, setWishlisted] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#e8e3d9]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        <button
          type="button"
          onClick={() => setWishlisted((prev) => !prev)}
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute top-3.5 right-3.5 bg-white/85 backdrop-blur-sm p-2 rounded-full text-[#292824] hover:bg-white transition-colors shadow-sm"
        >
          <Heart
            size={16}
            strokeWidth={1.5}
            className={wishlisted ? "fill-[#292824]" : ""}
          />
        </button>

        {product.label && (
          <span className="absolute top-3.5 left-3.5 bg-[#f5f2eb]/95 backdrop-blur-sm px-3 py-1 text-[9px] font-medium uppercase tracking-[1.5px] text-[#292824]">
            {product.label}
          </span>
        )}

        {/* Quick Add hover bar */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            type="button"
            className="w-full bg-[#292824]/90 backdrop-blur-sm text-white py-2.5 text-[10px] font-medium uppercase tracking-[2px] hover:bg-[#292824] transition-colors"
          >
            Quick Add
          </button>
        </div>
      </div>

      <div className="pt-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-sans text-[13px] font-medium tracking-wide text-[#292824]">
            {product.name}
          </h3>
          <p className="text-[13px] text-[#292824] whitespace-nowrap">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
        </div>

        <p className="text-[11px] text-[#77736d]">{product.category}</p>

        <div className="flex items-center gap-2 mt-1.5">
          {product.colors.map((color) => {
            const isSelected = selectedColor === color;
            return (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                aria-label={`Select color ${color}`}
                className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                  isSelected
                    ? "ring-1 ring-[#292824] ring-offset-2 ring-offset-[#f5f2eb] border-black/20"
                    : "border-black/15 hover:scale-110"
                }`}
                style={{ backgroundColor: color }}
              />
            );
          })}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
