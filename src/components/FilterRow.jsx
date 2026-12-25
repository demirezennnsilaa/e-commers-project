import { LayoutGrid, List, ChevronDown } from "lucide-react";

export default function FilterRow() {
  return (
    <section className="w-full bg-white">
      <div className="flex flex-col items-center gap-[24px]
                      w-full max-w-[1050px] mx-auto py-[24px]
                      md:flex-row md:justify-between">

        {/* Showing Results */}
        <div className="flex items-center px-[1px]">
          <h6 className="text-[14px] font-bold leading-[24px]
                         tracking-[0.2px] text-[#737373]">
            Showing all 12 results
          </h6>
        </div>

        {/* Views */}
        <div className="flex items-center gap-[15px] px-[1px]">
          <h6 className="text-[14px] font-bold leading-[24px]
                         tracking-[0.2px] text-[#737373]">
            Views:
          </h6>

          <div className="flex items-center gap-[15px]">

            <button
              type="button"
              aria-label="Grid view"
              className="flex items-center justify-center
                         w-[46px] h-[46px] border border-[#ECECEC]
                         rounded-[5px] text-[#252B42]"
            >
              <LayoutGrid size={16} fill="currentColor" />
            </button>

            <button
              type="button"
              aria-label="List view"
              className="flex items-center justify-center
                         w-[46px] h-[46px] border border-[#ECECEC]
                         rounded-[5px] text-[#737373]"
            >
              <List size={16} />
            </button>

          </div>
        </div>

        {/* Popularity and Filter */}
        <div className="flex items-center gap-[15px] px-[1px]">

          <div className="relative flex items-center
                          w-[141px] h-[50px]">

            <select
              aria-label="Sort products"
              className="appearance-none w-full h-full
                         bg-[#F9F9F9] border border-[#DDDDDD]
                         rounded-[5px] pl-[18px] pr-[30px]
                         text-[14px] font-normal leading-[28px]
                         tracking-[0.2px] text-[#737373]"
            >
              <option>Popularity</option>
            </select>

            <ChevronDown
              size={16}
              className="absolute right-[29px]
                         text-[#737373] pointer-events-none"
            />

          </div>

          <button
            type="button"
            className="flex items-center justify-center
                       w-[94px] h-[50px] rounded-[5px]
                       bg-[#23A6F0] text-white
                       text-[14px] font-bold leading-[24px]
                       tracking-[0.2px]"
          >
            Filter
          </button>

        </div>
      </div>
    </section>
  );
}