import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

const products = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  image: "/images/product-cover-5.png",
  title: "Graphic Design",
  category: "English Department",
  oldPrice: "$16.48",
  price: "$6.48",
}));

export default function ShopProducts() {
  return (
    <section className="w-full bg-white">

      <div className="w-[calc(100%_-_48px)]
                      max-w-[1124px] mx-auto
                      py-[48px] flex flex-col
                      items-center gap-[48px]">

        <div className="w-full max-w-[1048px]
                        flex flex-col items-center
                        md:flex-row md:flex-wrap
                        md:justify-center
                        gap-x-[30px] gap-y-[48px]">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="shop"
            />
          ))}

        </div>

        <Pagination />

      </div>

    </section>
  );
}