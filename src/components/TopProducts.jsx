export default function TopProducts() {
  return (
    <section className="w-full max-w-[1440px] mx-auto py-[24px] lg:py-[80px]">

      <div className="flex flex-col lg:flex-row items-center lg:items-stretch
                      w-[calc(100%-40px)] max-w-[345px]
                      lg:w-[90%] lg:max-w-[1183px]
                      mx-auto gap-[15px]">

        {/* 1. Büyük kart */}
        <div className="relative w-full lg:flex-[611] min-w-0
                        h-[556px] lg:h-[572px] overflow-hidden">

          <img
            src="/images/top-product-1.jpg"
            alt="Top Product 1"
            className="w-full h-full object-cover"
          />

          {/* 1. Mavi alan */}
          <div className="absolute bottom-0 left-0
                          w-full lg:w-[69%] xl:w-[420px]
                          h-[238px]
                          bg-[#2D8BC0]/75
                          flex flex-col items-start
                          gap-[26px] lg:gap-[20px]
                          pl-[41px] lg:pl-[30px] xl:pl-[66px]
                          pt-[60px] text-white">

            <h3 className="w-[192px] max-w-full
                           text-[24px] leading-[32px] font-bold">
              Top Product Of the Week
            </h3>

            <button className="w-[198px] max-w-full h-[52px]
                               shrink-0 border border-white
                               rounded-[5px] text-[14px]
                               leading-[22px] font-bold">
              EXPLORE ITEMS
            </button>

          </div>
        </div>

        {/* Sağdaki iki kartın container'ı */}
        <div className="flex flex-col w-full lg:flex-[557]
                        min-w-0 gap-[15px] lg:gap-[22px]">

          {/* 2. Kart */}
          <div className="relative w-full
                          h-[398px] lg:h-[289px] overflow-hidden">

            <img
              src="/images/top-product-2.jpg"
              alt="Top Product 2"
              className="w-full h-full object-cover"
            />

            {/* 2. Mavi alan */}
            <div className="absolute bottom-0 left-0
                            w-full lg:w-[80%] xl:w-[347px]
                            h-[238px] lg:h-[173px]
                            bg-[#2D8BC0]/75
                            flex flex-col items-start
                            gap-[26px] lg:gap-[22px]
                            pl-[41px] lg:pl-[24px] xl:pl-[36px]
                            pt-[60px] lg:pt-[28px]
                            text-white">

              <h3 className="w-[192px] lg:w-auto max-w-full
                             text-[24px] lg:text-[20px]
                             leading-[32px] lg:leading-[30px]
                             font-bold lg:font-medium">
                Top Product Of the Week
              </h3>

              <button className="w-[198px] max-w-full h-[52px]
                                 shrink-0 border border-white
                                 rounded-[5px] text-[14px]
                                 leading-[22px] font-bold">
                EXPLORE ITEMS
              </button>

            </div>
          </div>

          {/* 3. Kart */}
          <div className="relative w-full
                          h-[398px] lg:h-[261px] overflow-hidden">

            <img
              src="/images/top-product-3.jpg"
              alt="Top Product 3"
              className="w-full h-full object-cover"
            />

            {/* 3. Mavi alan */}
            <div className="absolute bottom-0 left-0
                            w-full lg:w-[80%] xl:w-[360px]
                            h-[238px] lg:h-[153px]
                            bg-[#2D8BC0]/75
                            flex flex-col items-start
                            gap-[26px] lg:gap-[20px]
                            pl-[41px] lg:pl-[24px] xl:pl-[36px]
                            pt-[60px] lg:pt-[28px]
                            text-white">

              <h3 className="w-[192px] lg:w-auto max-w-full
                             text-[24px] lg:text-[20px]
                             leading-[32px] lg:leading-[30px]
                             font-bold lg:font-medium">
                Top Product Of the Week
              </h3>

              <button className="w-[198px] max-w-full h-[52px]
                                 shrink-0 border border-white
                                 rounded-[5px] text-[14px]
                                 leading-[22px] font-bold">
                EXPLORE ITEMS
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}