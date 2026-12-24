import { LayoutGrid, List, ChevronDown } from "lucide-react";

export default function ShopFilter() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1050px] mx-auto flex flex-col
                      items-center gap-6 py-6 px-5
                      md:flex-row md:justify-between">

        <h6 className="text-sm leading-6 font-bold text-[#737373]">
          Showing all 12 results
        </h6>

        <div className="flex items-center gap-[15px]">

          <h6 className="text-sm leading-6 font-bold text-[#737373]">
            Views:
          </h6>

          <button
            aria-label="Grid view"
            className="w-[46px] h-[46px] flex items-center
                       justify-center border border-[#ECECEC]
                       rounded-[5px] text-[#252B42]"
          >
            <LayoutGrid size={16} />
          </button>

          <button
            aria-label="List view"
            className="w-[46px] h-[46px] flex items-center
                       justify-center border border-[#ECECEC]
                       rounded-[5px] text-[#737373]"
          >
            <List size={16} />
          </button>

        </div>

        <div className="flex items-center gap-[15px]">

          <button className="flex items-center justify-between
                             w-[141px] h-[50px] px-4
                             bg-[#F9F9F9] border border-[#DDDDDD]
                             rounded-[5px] text-sm text-[#737373]">
            Popularity
            <ChevronDown size={16} />
          </button>

          <button className="w-[96px] h-[50px] bg-[#23A6F0]
                             text-white text-sm font-bold
                             rounded-[5px]">
            Filter
          </button>

        </div>

      </div>
    </section>
  );
}