import {
  AlarmClock,
  ChartArea,
  ChevronRight,
} from "lucide-react";

export default function FeaturedMobileCard({ image }) {
  return (
    <article className="flex flex-col w-full max-w-[330px] bg-white shadow-sm">

      {/* Image */}
      <div className="relative w-full h-[300px]">
        <img
          src={image}
          alt="Featured post"
          className="w-full h-full object-cover"
        />

        <span className="absolute top-[20px] left-[20px] bg-[#E74040] text-white px-[10px] rounded-[3px] text-[14px] leading-[24px] font-bold shadow-sm">
          NEW
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-[10px] px-[25px] pt-[25px] pb-[35px]">

        {/* Tags */}
        <div className="flex items-center gap-[15px] text-[12px] leading-[16px]">
          <span className="text-[#8EC2F2]">Google</span>
          <span className="text-[#737373]">Trending</span>
          <span className="text-[#737373]">New</span>
        </div>

        <h4 className="text-[#252B42] text-[20px] leading-[30px] font-normal">
          Loudest à la Madison #1 (L'integral)
        </h4>

        <p className="text-[#737373] text-[14px] leading-[20px]">
          We focus on ergonomics and meeting you where you
          work. It's only a keystroke away.
        </p>

        {/* Date and Comments */}
        <div className="flex items-center justify-between py-[15px] text-[12px] leading-[16px] text-[#737373]">

          <div className="flex items-center gap-[5px]">
            <AlarmClock size={16} color="#23A6F0" />
            <span>22 April 2021</span>
          </div>

          <div className="flex items-center gap-[5px]">
            <ChartArea size={16} color="#23856D" />
            <span>10 comments</span>
          </div>

        </div>

        <button className="flex items-center self-start gap-[10px] text-[#737373] text-[14px] leading-[24px] font-bold">
          Learn More
          <ChevronRight size={16} color="#23A6F0" />
        </button>

      </div>
    </article>
  );
}