import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function ShopHeader() {
  return (
    <section className="w-full bg-[#FAFAFA]">
      <div className="w-[calc(100%_-_48px)] max-w-[1050px]
                      mx-auto py-[24px]
                      flex flex-col items-center gap-[30px]
                      lg:flex-row lg:justify-between">

        <h2 className="text-2xl leading-8 font-bold
                       text-[#252B42] tracking-[0.1px]">
          Shop
        </h2>

        <div className="flex items-center gap-[15px]">

          <Link
            to="/"
            className="text-sm leading-6 font-bold
                       text-[#252B42]"
          >
            Home
          </Link>

          <ChevronRight
            className="w-4 h-4 text-[#BDBDBD]"
          />

          <span className="text-sm leading-6 font-bold
                           text-[#BDBDBD]">
            Shop
          </span>

        </div>
      </div>
    </section>
  );
}