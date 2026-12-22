

export default function ProductCard({ product }) {
  return (
    <div className="flex flex-col items-center w-[290px] max-w-full md:w-[183px]">

      <img
        src={product.image}
        alt={product.title}
        className="w-full h-[360px] md:h-[238px] object-cover"
      />

      <div className="flex flex-col items-center gap-[10px] pt-[25px] pb-[35px] px-[25px]">

        <h5 className="text-base leading-6 font-bold text-[#252B42]">
          {product.title}
        </h5>

        <p className="text-sm leading-6 font-bold text-[#737373]">
          {product.category}
        </p>

        <div className="flex items-center gap-[5px] py-[5px] font-bold text-base leading-6">

          <span className="text-[#BDBDBD]">
            {product.oldPrice}
          </span>

          <span className="text-[#23856D]">
            {product.price}
          </span>

        </div>
      </div>
    </div>
  );
}