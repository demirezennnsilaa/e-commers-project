export default function ProductCard({ product, variant = "home" }) {
  const isShop = variant === "shop";

  return (
    <div
      className={`flex flex-col items-center max-w-full
        ${isShop
          ? "w-[348px] md:w-[238px]"
          : "w-[290px] md:w-[183px]"
        }`}
    >
      <img
        src={product.image}
        alt={product.title}
        className={`w-full object-cover
          ${isShop
            ? "h-[300px]"
            : "h-[360px] md:h-[238px]"
          }`}
      />

      <div className="flex flex-col items-center gap-[10px]
                      pt-[25px] pb-[35px] px-[25px]">

        <h5 className="text-base leading-6 font-bold text-[#252B42]">
          {product.title}
        </h5>

        <p className="text-sm leading-6 font-bold text-[#737373]">
          {product.category}
        </p>

        <div className="flex items-center gap-[5px] py-[5px]
                        px-[3px] font-bold text-base leading-6">

          <span className="text-[#BDBDBD]">
            {product.oldPrice}
          </span>

          <span className="text-[#23856D]">
            {product.price}
          </span>

        </div>

        {/* PRODUCT COLORS */}
        {isShop && (
          <div className="flex items-center gap-[6.08px]">

            <span className="w-4 h-4 rounded-full bg-[#23A6F0]" />

            <span className="w-4 h-4 rounded-full bg-[#23856D]" />

            <span className="w-4 h-4 rounded-full bg-[#E77C40]" />

            <span className="w-4 h-4 rounded-full bg-[#23856D]" />

          </div>
        )}

      </div>
    </div>
  );
}