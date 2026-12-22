import { useState } from "react";
import ProductCard from "./ProductCard";

export default function BestsellerProducts() {
    const products = [1, 2, 3, 4, 5, 1, 6, 7, 8, 3].map(
  (imageNumber, index) => ({
    id: index + 1,
    image: `/images/product-${imageNumber}.png`,
    title: "Graphic Design",
    category: "English Department",
    oldPrice: "$16.48",
    price: "$6.48",
  })
);
const [visibleCount, setVisibleCount] = useState(5);

  return (
    <section className="w-full max-w-[1440px] mx-auto bg-white">

      <div className="w-full max-w-[1124px] mx-auto
                      flex flex-col items-center
                      gap-[24px] py-[80px] px-[20px]
                      xl:px-0">

        {/* Başlık alanı */}
        <div className="flex flex-col items-center
                        text-center gap-[10px]
                        w-full max-w-[261px]
                        lg:max-w-[691px]">

          <h4 className="hidden lg:block
                         text-[20px] leading-[30px]
                         font-normal text-[#737373]">
            Featured Products
          </h4>

          <h3 className="max-w-[239px] lg:max-w-none
                         text-[24px] leading-[32px]
                         font-bold text-[#252B42]">
            BESTSELLER PRODUCTS
          </h3>

          <p className="text-[14px] leading-[20px]
                        font-normal text-[#737373]">
            Problems trying to resolve the conflict between
          </p>

        </div>

        <div className="flex flex-col items-center gap-[30px] lg:flex-row lg:flex-wrap lg:justify-center w-full max-w-[1050px] mx-auto">

  {products.map((product, index) => (
    <div
      key={product.id}
      className={
        index < visibleCount
          ? "flex"
          : "hidden lg:flex"
      }
    >
      <ProductCard product={product} />
    </div>
  ))}

</div>

        {/* Load More Products */}
        <button
  onClick={() => setVisibleCount(prev => prev + 5)}
  className={`${visibleCount >= products.length ? "hidden lg:flex" : "flex"} items-center justify-center w-[261px] h-[52px] border border-[#23A6F0] rounded-[5px] text-[#23A6F0] font-bold text-sm leading-[22px] cursor-pointer`}
>
  LOAD MORE PRODUCTS
</button>

      </div>

    </section>
  );
}