import { useState } from "react";

export default function Pagination() {
  const [activePage, setActivePage] = useState(2);

  return (
    <div className="flex justify-center w-full">
  <div className="flex w-[313px] max-w-full h-[74px]
                  rounded-[6.73px] border-[1.35px]
                  border-[#BDBDBD] overflow-hidden
                  text-sm leading-6 font-bold">

        <button
  onClick={() => setActivePage(1)}
  disabled={activePage === 1}
  className={`flex items-center justify-center w-[84px]
    border-r border-[#E6E6E6]
    ${
      activePage === 1
        ? "bg-[#F3F3F3] text-[#BDBDBD] cursor-not-allowed"
        : "bg-white text-[#23A6F0] cursor-pointer hover:bg-[#23A6F0] hover:text-white"
    }`}
>
  First
</button>

        {[1, 2, 3].map((page) => (
          <button
            key={page}
            onClick={() => setActivePage(page)}
            className={`flex items-center justify-center border-r border-[#E6E6E6]
              ${page === 1 ? "w-[46px]" : "w-[49px]"}
              ${
                activePage === page
                  ? "bg-[#23A6F0] text-white"
                  : "bg-white text-[#23A6F0]"
              }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() =>
            setActivePage((prev) => Math.min(prev + 1, 3))
          }
          className="flex items-center justify-center w-[85px] text-[#23A6F0] bg-white"
        >
          Next
        </button>

      </div>
    </div>
  );
}