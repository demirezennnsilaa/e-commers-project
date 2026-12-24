import {
  Search,
  ShoppingCart,
  AlignRight,
  User,
  Heart,
  ChevronDown
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white">

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between lg:px-10">

        {/* Logo ve mobil ikonlar */}
        <div className="flex items-center justify-between h-[104px] px-[35px] lg:px-0 lg:h-[80px]">

          <Link
            to="/"
            className="text-2xl leading-8 font-bold tracking-[0.1px] text-[#252B42]"
          >
            Bandage
          </Link>

          <div className="flex items-center gap-6 text-[#252B42] lg:hidden">

            <Search className="w-6 h-6" />

            <ShoppingCart className="w-6 h-6" />

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              className="cursor-pointer"
            >
              <AlignRight className="w-6 h-6" />
            </button>

          </div>

        </div>

        {/* Mobil navigasyon */}
        <nav
          className={`${isMenuOpen ? "flex" : "hidden"}
            flex-col items-center gap-[30px]
            mt-[60px] mb-[98px]
            text-[30px] leading-[45px]
            font-medium text-[#737373] lg:hidden`}
        >

          <Link to="/">Home</Link>

          <Link to="/shop">Product</Link>

          <Link to="/pricing">Pricing</Link>

          <Link to="/contact">Contact</Link>

        </nav>

        {/* Desktop navigasyon */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-bold text-[#737373]">

          <Link to="/">Home</Link>

          <Link to="/shop" className="flex items-center gap-1">
            Shop
            <ChevronDown size={14} />
          </Link>

          <Link to="/about">About</Link>

          <Link to="/blog">Blog</Link>

          <Link to="/contact">Contact</Link>

          <Link to="/pages">Pages</Link>

        </nav>

        {/* Desktop ikonlar */}
        <div className="hidden lg:flex items-center gap-6 text-[#23A6F0] text-sm font-bold">

          <Link to="/login" className="flex items-center gap-1">
            <User size={16} />
            Login / Register
          </Link>

          <Search size={20} />

          <ShoppingCart size={20} />

          <Heart size={20} />

        </div>

      </div>

    </header>
  );
}