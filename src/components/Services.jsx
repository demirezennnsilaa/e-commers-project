import { BookOpen, BookOpenText, TrendingUp } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: 1,
      icon: BookOpen,
      title: "Easy Wins",
      description: "Get your best looking smile now!",
    },
    {
      id: 2,
      icon: BookOpenText,
      title: "Concrete",
      description:
        "Defalcate is most focused in helping you discover your most beautiful smile",
    },
    {
      id: 3,
      icon: TrendingUp,
      title: "Hack Growth",
      description: "Overcame any hurdle or any other problem.",
    },
  ];

  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[414px] flex-col items-center gap-[80px] py-[80px] md:max-w-[1050px]">

        {/* Section Title */}
        <div className="flex w-full max-w-[691px] flex-col items-center gap-[10px] text-center">

          <h4 className="text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
            Featured Products
          </h4>

          <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
            THE BEST SERVICES
          </h2>

          <p className="max-w-[225px] text-[14px] leading-[20px] tracking-[0.2px] text-[#737373] md:max-w-none">
            Problems trying to resolve the conflict between
          </p>

        </div>

        {/* Service Cards */}
        <div className="flex w-full max-w-[329px] flex-col items-center gap-[30px] md:max-w-[1045px] md:flex-row md:items-start">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="flex w-full flex-col items-center gap-[20px] px-[20px] py-[35px] text-center md:flex-1"
              >

                <div className="flex h-[72px] w-[72px] items-center justify-center text-[#23A6F0]">
                  <Icon size={64} strokeWidth={2} />
                </div>

                <h3 className="w-full max-w-[235px] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
                  {service.title}
                </h3>

                <p className="w-full max-w-[225px] text-[14px] leading-[20px] tracking-[0.2px] text-[#737373]">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}