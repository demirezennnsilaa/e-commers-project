const categories = [
  { id: 1, image: "/images/category-1.png" },
  { id: 2, image: "/images/category-2.png" },
  { id: 3, image: "/images/category-3.png" },
  { id: 4, image: "/images/category-4.png" },
  { id: 5, image: "/images/category-5.png" },
];

export default function ShopCategories() {
  return (
    <section className="w-full bg-[#FAFAFA]">
      <div className="flex flex-col items-center gap-[15px]
                      px-5 pb-12 mx-auto max-w-[1088px]
                      lg:flex-row lg:px-0">

        {categories.map((category) => (
          <div
            key={category.id}
            className="relative w-full max-w-[333px]
                       h-[300px] overflow-hidden
                       lg:flex-1 lg:h-[223px]"
          >
            <img
              src={category.image}
              alt="Clothing category"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-[#212121]/25">
            </div>

            <div className="absolute inset-0 flex flex-col
                            items-center justify-center
                            gap-[10px] text-white">

              <h5 className="text-[16px] leading-6 font-bold">
                CLOTHS
              </h5>

              <p className="text-[14px] leading-6
                            font-medium lg:leading-5">
                5 Items
              </p>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}