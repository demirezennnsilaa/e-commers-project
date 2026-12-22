export default function WeLoveWhatWeDo() {
  return (
    <section className="w-full bg-white py-[80px] px-5">
      <div className="max-w-[1050px] mx-auto flex flex-col items-center gap-[50px] lg:flex-row lg:gap-[90px]">

        {/* Görseller */}
        <div className="flex items-center w-full max-w-[374.5px] gap-[11.68px] lg:max-w-[513px] lg:gap-[16px]">
          <img
            src="/images/featured-1.png"
            alt="Woman with glasses"
            className="w-[42.3%] aspect-[217/498] object-cover"
          />

          <img
            src="/images/featured-2.png"
            alt="Woman with headphones"
            className="w-[54.6%] aspect-[280/498] object-cover"
          />
        </div>

        {/* Metin alanı */}
        <div className="order-first lg:order-last flex flex-col gap-[16px] w-full max-w-[280px] lg:max-w-[447px]">

          <h5 className="text-[#23A6F0] font-bold text-[16px] leading-[24px] tracking-[0.1px]">
            Featured Products
          </h5>

          <h2 className="text-[#252B42] font-bold text-[40px] leading-[50px] tracking-[0.2px]">
            We love what we do
          </h2>

          <div className="flex flex-col gap-[20px] max-w-[258px] lg:max-w-[351px] text-[#737373] text-[14px] leading-[20px] tracking-[0.2px]">
            <p>
              Problems trying to resolve the conflict between
              the two major realms of Classical physics:
              Newtonian mechanics.
            </p>

            <p>
              Problems trying to resolve the conflict between
              the two major realms of Classical physics:
              Newtonian mechanics
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}