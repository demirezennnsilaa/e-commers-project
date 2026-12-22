export default function Slider() {
  return (
    <section className="relative flex flex-col md:flex-row items-center w-[90%] max-w-[1292px] mx-auto md:h-[622px] md:rounded-[20px] md:bg-gradient-to-r md:from-[#96E9FB] md:to-[#ABECD6]">

      <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left gap-8 px-8 py-20 rounded-xl bg-gradient-to-r from-[#96E9FB] to-[#ABECD6] md:bg-none md:w-[55%] md:pl-[8%]">

        <h5 className="text-[#2A7CC7] font-bold text-base">
          SUMMER 2020
        </h5>

        <h1 className="text-[40px] lg:text-[58px] leading-tight font-bold text-[#252B42]">
          NEW COLLECTION
        </h1>

        <p className="text-[#737373] text-xl max-w-[380px]">
          We know how large objects will act,
          but things on a small scale.
        </p>

        <button className="bg-[#23A6F0] text-white font-bold text-2xl px-10 py-4 rounded-md">
          SHOP NOW
        </button>

      </div>

      <div className="relative w-full md:w-[45%] md:self-stretch flex items-end justify-center">

       {/* Büyük beyaz daire */}
<div className="hidden md:block absolute top-0 right-0 w-full max-w-[500px] aspect-square bg-white rounded-full"></div>

{/* Sol üst beyaz daire */}
<div className="hidden md:block absolute top-0 left-0 w-[80px] h-[80px] bg-white rounded-full"></div>

{/* Sağ küçük beyaz daire */}
<div className="hidden md:block absolute z-20 top-[39%] -right-[55px] w-[31.24px] h-[31.24px] bg-white rounded-full"></div>

{/* Sol küçük mor daire */}
<div className="hidden md:block absolute z-20 top-[66%] left-[8%] w-[15.26px] h-[15.26px] bg-[#977DF4] rounded-full"></div>

{/* Sağ küçük mor daire */}
<div className="hidden md:block absolute top-[18%] -right-[62px] w-[15.26px] h-[15.26px] bg-[#977DF4] rounded-full"></div>

        <img
  src="/images/technology 1.png"
  alt="New Collection"
  className="relative z-10 w-full max-w-[410px] md:max-w-full lg:max-w-[696px] lg:w-[120%] lg:shrink-0 lg:-translate-x-[30px] h-auto"
/>

      </div>

    </section>
  );
}