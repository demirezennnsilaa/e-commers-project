import { Search, ShoppingCart, AlignRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="flex flex-col w-full bg-white">

      {/* Logo ve ikonlar */}
      <div className="flex items-center justify-between h-[104px] pl-[35px] pr-[38px]">

        <Link
          to="/"
          className="text-2xl leading-8 font-bold tracking-[0.1px] text-[#252B42]"
        >
          Bandage
        </Link>

        <div className="flex items-center gap-6 text-[#252B42]">
          <Search className="w-6 h-6" />
          <ShoppingCart className="w-6 h-6" />
          <AlignRight className="w-6 h-6" />
        </div>

      </div>

      {/* Navigasyon menüsü */}
      <nav className="flex flex-col items-center gap-[30px] mt-[60px] mb-[98px] text-[30px] leading-[45px] font-medium text-[#737373]">

        <Link to="/">Home</Link>
        <Link to="/shop">Product</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/contact">Contact</Link>

      </nav>

    </header>
  );
}