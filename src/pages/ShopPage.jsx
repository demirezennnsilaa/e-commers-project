import ShopCategories from "../components/ShopCategories";
import ShopFilter from "../components/ShopFilter";
import ShopProducts from "../components/ShopProducts";
import Brands from "../components/Brands";
import ShopHeader from "../components/ShopHeader";

export default function ShopPage() {
  return (
    <div className="flex flex-col">

      <ShopHeader />
      <ShopCategories />

      <ShopFilter />
       
      <ShopProducts />

      <div className="w-full bg-[#FAFAFA]">
        <Brands />
      </div>

    </div>
  );
}