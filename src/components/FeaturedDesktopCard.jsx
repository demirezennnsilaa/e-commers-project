import {
  Heart,
  ShoppingCart,
  Eye,
  Star,
  Download,
  AlarmClock,
  ChartNoAxesCombined,
  ChartArea,
  ChevronRight,
} from "lucide-react";

export default function FeaturedDesktopCard({ image }) {
  return (
    <article className="flex w-full max-w-[501px] bg-white">

      {/* Image */}
      <div className="relative w-[209px] h-[404px] shrink-0">
        <img
          src={image}
          alt="Featured post"
          className="w-full h-full object-cover"
        />

        {/* Sale */}
        <span className="absolute top-[20px] left-[20px] bg-[#E74040] text-white px-[10px] rounded-[3px] text-[14px] leading-[24px] font-bold shadow-sm">
          Sale
        </span>

        {/* Product Actions */}
        <div className="absolute bottom-[24px] left-0 w-full flex justify-center gap-[10px]">
          {[Heart, ShoppingCart, Eye].map((Icon, index) => (
            <button
              key={index}
              aria-label={["Favorite", "Add to cart", "View"][index]}
              className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center text-[#252B42]"
            >
              <Icon size={20} />
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col w-[292px] min-w-0 gap-[10px] px-[25px] pt-[25px] pb-[35px]">

        <div className="flex items-center justify-between">
          <span className="text-[#23A6F0] text-[14px] leading-[24px] font-bold">
            English Department
          </span>

          <div className="flex items-center gap-[5px] bg-[#252B42] text-white rounded-full p-[5px]">
            <Star
              size={16}
              fill="#FFCE31"
              color="#FFCE31"
            />
            <span className="text-[12px] leading-[16px]">
              4.9
            </span>
          </div>
        </div>

        <h5 className="text-[#252B42] text-[16px] leading-[24px] font-bold">
          Graphic Design
        </h5>

        <p className="text-[#737373] text-[14px] leading-[20px]">
          We focus on ergonomics and meeting you where you
          work. It's only a keystroke away.
        </p>

        {/* Sales */}
        <div className="flex items-center gap-[10px] text-[#737373]">
          <Download size={16} />
          <span className="text-[14px] leading-[24px] font-bold">
            15 Sales
          </span>
        </div>

        {/* Prices */}
        <div className="flex items-center gap-[5px] px-[3px] py-[5px] text-[16px] leading-[24px] font-bold">
          <span className="text-[#BDBDBD]">$16.48</span>
          <span className="text-[#23856D]">$6.48</span>
        </div>

        {/* Product Colors */}
        <div className="flex gap-[6.08px]">
  <span className="w-[16px] h-[16px] rounded-full bg-[#23A6F0]" />
  <span className="w-[16px] h-[16px] rounded-full bg-[#23856D]" />
  <span className="w-[16px] h-[16px] rounded-full bg-[#E77C40]" />
  <span className="w-[16px] h-[16px] rounded-full bg-[#252B42]" />
</div>

        {/* Information */}
        <div className="flex items-center justify-between py-[15px] text-[12px] leading-[16px] text-[#737373]">
          <div className="flex items-center gap-[5px]">
            <AlarmClock size={16} color="#23A6F0" />
            <span>22h...</span>
          </div>

          <div className="flex items-center gap-[5px]">
            <ChartNoAxesCombined size={16} color="#E77C40" />
            <span>64 Lessons</span>
          </div>

          <div className="flex items-center gap-[5px]">
            <ChartArea size={16} color="#23856D" />
            <span>Progress</span>
          </div>
        </div>

        {/* Learn More */}
        <button className="flex items-center self-start gap-[10px] border border-[#23A6F0] text-[#23A6F0] rounded-full px-[20px] py-[10px] text-[14px] leading-[24px] font-bold">
          Learn More
          <ChevronRight size={16} />
        </button>

      </div>
    </article>
  );
}