import { useState } from "react";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  Heart,
} from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    "New In",
    "Women",
    "Men",
    "Accessories",
    "Collections",
    "Journal",
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#f5f2eb]/95 backdrop-blur-md border-b border-[#e4ded2]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="h-[72px] flex items-center justify-between gap-6">
          {/* Mobile menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-1 -ml-1 text-[#292824]"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={21} strokeWidth={1.5} /> : <Menu size={21} strokeWidth={1.5} />}
          </button>

          {/* Logo */}
          <a
            href="/"
            className="text-2xl md:text-3xl tracking-tight text-[#292824] font-serif"
          >
            TrendZ
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navigation.map((item) => (
              <a
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                key={item}
                className="text-[11px] font-medium uppercase tracking-[1.8px] text-[#292824]/85 hover:text-[#292824] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#292824] hover:after:w-full after:transition-all after:duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-5 md:gap-6 text-[#292824]">
            <button
              aria-label="Search"
              className="hover:opacity-60 transition-opacity"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>

            <button
              aria-label="Account"
              className="hidden sm:block hover:opacity-60 transition-opacity"
            >
              <UserRound size={18} strokeWidth={1.5} />
            </button>

            <button
              aria-label="Wishlist"
              className="hidden sm:block hover:opacity-60 transition-opacity"
            >
              <Heart size={18} strokeWidth={1.5} />
            </button>

            <button
              aria-label="Shopping bag"
              className="relative hover:opacity-60 transition-opacity"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="lg:hidden border-t border-[#e4ded2] py-6 flex flex-col gap-4">
            {navigation.map((item) => (
              <a
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                key={item}
                onClick={() => setMenuOpen(false)}
                className="text-xs uppercase tracking-[2px] text-[#292824] py-1"
              >
                {item}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
