import FeaturedDesktopCard from "./FeaturedDesktopCard";
import FeaturedMobileCard from "./FeaturedMobileCard";

export default function FeaturedPosts() {
  const desktopImages = [
    "/images/featured-desktop-1.png",
    "/images/featured-desktop-2.png",
  ];

  const mobileImages = [
    "/images/featured-mobile-1.png",
    "/images/featured-mobile-2.png",
  ];
  
  return (
    <section className="w-full bg-white">

      <div className="flex flex-col items-center w-full max-w-[1050px] mx-auto px-[20px] py-[80px] gap-[80px] lg:px-0 lg:gap-[96px]">

        {/* Section Title */}
        <div className="flex flex-col items-center gap-[10px] text-center">

          <h6 className="text-[#23A6F0] text-[14px] leading-[24px] font-bold">
            Practice Advice
          </h6>

          <h2 className="text-[#252B42] text-[40px] leading-[50px] font-bold">
            Featured Posts
          </h2>

        </div>

        {/* Mobile Cards */}
        <div className="flex flex-col items-center w-full gap-[30px] lg:hidden">
          {mobileImages.map((image) => (
            <FeaturedMobileCard
              key={image}
              image={image}
            />
          ))}
        </div>

        {/* Desktop Cards */}
        <div className="hidden lg:flex flex-row justify-center items-center w-full gap-[30px]">
          {desktopImages.map((image) => (
            <FeaturedDesktopCard
              key={image}
              image={image}
            />
          ))}
        </div>

      </div>

    </section>
  );
}