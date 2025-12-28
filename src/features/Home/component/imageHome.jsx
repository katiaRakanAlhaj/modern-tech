import { useState } from "react";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const ImageHome = ({ dataTechnology, sliderData }) => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0); // Track active slide index

  return (
    <div className="w-full lg:h-[120vh] md:h-[80vh] h-[80vh] relative">
      <Swiper
        modules={[Autoplay, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)} // Update active slide index
        className="absolute w-full h-full"
      >
        {sliderData?.data?.map((imageUrl, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full relative h-full bg-cover bg-center transition-all duration-700"
              style={{ backgroundImage: `url(${imageUrl.banner})` }}
            />
            <div className="absolute inset-0 opacity-50 bg-[#00000080] z-10" />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="container1 mx-auto">
        {/* Render only the content for the active slide */}
        {sliderData?.data?.[activeIndex] && (
          <div className="absolute space-y-4 lg:w-[35%] w-[70%] lg:top-72 top-28 z-10">
            <h1 className="text-[#FFFFFF] font-[700] lg:text-[30px]">
              {sliderData.data[activeIndex]?.title}
            </h1>
            {sliderData.data[activeIndex]?.description
              ?.split("\n")
              .map((line, index) => (
                <p key={index} className="lg:text-[18px] text-white font-[400]">
                  {line}
                </p>
              ))}
            <div className="flex gap-x-4">
              <Link to="/contact">
                <button className="flex items-center justify-center gap-x-2 w-[16rem] h-[3rem] text-white bg-[#EF5CA2] rounded-full">
                  <p className="lg:text-[1.4rem] text-[0.9rem]">
                    {t("Get Started Now")}
                  </p>
                  <span className="text-[1.4rem]">
                    {i18next.language === "en" ? (
                      <BsArrowRight />
                    ) : (
                      <BsArrowLeft />
                    )}
                  </span>
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="container1 mx-auto hidden lg:block">
        {/* Moved outside of container1 and adjusted positioning */}
        <div
          style={{ boxShadow: "0px 0px 32px 0px rgba(0, 0, 0, 0.25)" }}
          className="absolute z-10  transform  flex items-center justify-center rounded-3xl lg:px-10 bg-white -bottom-16 lg:w-[55rem] w-[90%] lg:h-[10rem] h-[7rem]"
        >
          <div className="flex items-center h-full">
            {dataTechnology?.data?.map((item, index) => (
              <div key={item.id} className="flex items-center h-full">
                {/* Technology Item */}
                <div className="flex flex-col justify-center h-full px-4">
                  <img
                    className="lg:w-[4rem] lg:h-[3rem] w-[2rem] h-[2rem] object-contain"
                    src={item.image}
                    alt={item.name}
                  />
                  <p className="font-[700] text-[#333333] lg:text-[1.4rem] text-[0.8rem] mt-2">
                    {item.name}
                  </p>
                </div>

                {/* Divider - only show between items */}
                {index !== dataTechnology.data.length - 1 && (
                  <div className="h-[60%] w-[0.1rem] bg-gray-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto block lg:hidden">
        {/* Moved outside of container1 and adjusted positioning */}
        <div
          style={{ boxShadow: "0px 0px 32px 0px rgba(0, 0, 0, 0.25)" }}
          className="absolute z-10  transform  flex items-center justify-center rounded-3xl lg:px-10 bg-white -bottom-16 lg:w-[55rem] w-[90%] lg:h-[10rem] h-[7rem]"
        >
          <div className="flex items-center h-full">
            {dataTechnology?.data?.map((item, index) => (
              <div key={item.id} className="flex items-center h-full">
                {/* Technology Item */}
                <div className="flex flex-col justify-center h-full px-4">
                  <img
                    className="lg:w-[4rem] lg:h-[3rem] w-[2rem] h-[2rem] object-contain"
                    src={item.image}
                    alt={item.name}
                  />
                  <p className="font-[700] text-[#333333] lg:text-[1.4rem] text-[0.8rem] mt-2">
                    {item.name}
                  </p>
                </div>

                {/* Divider - only show between items */}
                {index !== dataTechnology.data.length - 1 && (
                  <div className="h-[60%] w-[0.1rem] bg-gray-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ImageHome;
