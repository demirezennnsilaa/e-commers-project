export default function Slider() {
  return (
    <section className="flex flex-col md:flex-row items-center mx-4 md:mx-10">

      <div className="flex flex-col items-center md:items-start text-center md:text-left gap-8 px-8 py-20 rounded-xl bg-gradient-to-r from-[#96E9FB] to-[#ABECD6] md:flex-1">

        <h5 className="text-[#2A7CC7] font-bold">
          SUMMER 2020
        </h5>

        <h1 className="text-[40px] md:text-[58px] font-bold text-[#252B42]">
          NEW COLLECTION
        </h1>

        <p className="text-[#737373] text-xl">
          We know how large objects will act,
          but things on a small scale.
        </p>

        <button className="bg-[#23A6F0] text-white font-bold px-10 py-4 rounded-md">
          SHOP NOW
        </button>

      </div>

      <img
        src="/images/technology 1.png"
        alt="New Collection"
        className="w-full max-w-[410px] md:max-w-[600px] h-auto"
      />

    </section>
  );
}