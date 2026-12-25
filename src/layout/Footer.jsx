import { useLocation } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const footerLinks = [
  {
    title: "Company Info",
    links: ["About Us", "Carrier", "We are hiring", "Blog"],
    width: "lg:w-[148px]",
  },
  {
    title: "Legal",
    links: ["About Us", "Carrier", "We are hiring", "Blog"],
    width: "lg:w-[152px]",
  },
  {
    title: "Features",
    links: [
      "Business Marketing",
      "User Analytic",
      "Live Chat",
      "Unlimited Support",
    ],
    width: "lg:w-[148px]",
  },
  {
    title: "Resources",
    links: ["IOS & Android", "Watch a Demo", "Customers", "API"],
    width: "lg:w-[152px]",
  },
];

export default function Footer() {
  const location = useLocation();
  const isShopPage = location.pathname === "/shop";

  return (
    <footer className="w-full tracking-[0.2px]">

      {/* FOOTER TOP */}
      <div
  className={`w-full lg:min-h-[142px]
    ${isShopPage ? "bg-white" : "bg-[#FAFAFA]"}`}
>
        <div
          className="w-[calc(100%-48px)] max-w-[321px] mx-auto
                     py-10 flex flex-col gap-5
                     lg:w-[calc(100%-48px)] lg:max-w-[1050px]
                     lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex items-center lg:w-[236px] lg:h-[58px]">
            <h3 className="text-2xl leading-8 font-bold text-[#252B42]">
              Bandage
            </h3>
          </div>

          <div className="flex items-center gap-[20px]
                text-[#23A6F0]
                lg:w-[236px] lg:justify-center">
  <FaFacebook className="w-[24px] h-[24px]" />
  <FaInstagram className="w-[24px] h-[24px]" />
  <FaTwitter className="w-[24px] h-[24px]" />
</div>
        </div>

        <div className="hidden lg:block max-w-[1050px] mx-auto border-b border-[#E6E6E6]" />
      </div>

      {/* FOOTER MIDDLE */}
      <div className="w-full bg-white xl:min-h-[272px]">
        <div
  className="w-[calc(100%_-_48px)]
             max-w-[321px] mx-auto
             py-[70px] flex flex-col gap-[30px]
             lg:max-w-[1050px] lg:py-[50px]
             lg:flex-row lg:flex-wrap
             xl:flex-nowrap"
>
          {footerLinks.map((section) => (
            <div
              key={section.title}
              className={`flex flex-col gap-5 lg:shrink-0 ${section.width}`}
            >
              <h5 className="text-base leading-6 font-bold text-[#252B42]">
                {section.title}
              </h5>

              <div className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-sm leading-6 font-bold
                      text-[#737373] hover:text-[#23A6F0]
                      xl:whitespace-nowrap"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}

          {/* GET IN TOUCH */}
          <div className="flex flex-col gap-5 w-full max-w-[321px] lg:shrink-0">
            <h5 className="text-base leading-6 font-bold text-[#252B42]">
              Get In Touch
            </h5>

            <div className="flex flex-col gap-px">
              <form
                onSubmit={(event) => event.preventDefault()}
                className="flex w-full h-[58px] rounded-[5px]
                           border border-[#E6E6E6] overflow-hidden
                           bg-[#F9F9F9]"
              >
                <input
                  type="email"
                  placeholder="Your Email"
                  aria-label="Your Email"
                  required
                  className="flex-1 min-w-0 h-full px-5
                             bg-[#F9F9F9] text-sm leading-7
                             font-normal text-[#737373]
                             outline-none placeholder:text-[#737373]"
                />

                <button
                  type="submit"
                  className="w-[117px] h-full shrink-0
                             flex items-center justify-center
                             bg-[#23A6F0] text-white
                             text-sm leading-7 font-normal
                             tracking-[0.2px] cursor-pointer"
                >
                  Subscribe
                </button>
              </form>

              <p className="ml-[2px] text-xs leading-7 font-normal text-[#737373]">
                Lore imp sum dolor Amit
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="w-full bg-[#FAFAFA]">
        <div
          className="w-[calc(100%-48px)] max-w-[321px] mx-auto
                     py-[25px] flex items-center justify-center
                     lg:max-w-[1050px] lg:justify-start"
        >
          <h6
            className="text-sm leading-6 font-bold text-[#737373]
                       text-center max-w-[240px]
                       lg:max-w-none lg:text-left"
          >
            Made With Love By Finland All Right Reserved
          </h6>
        </div>
      </div>

    </footer>
  );
}
