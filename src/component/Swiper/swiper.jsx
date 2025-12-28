// components/ImageSwiper.jsx
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import arrow2 from "../../assets/images/arrow2.png";
const SwiperImage = ({ singleProjectData, singleServiceData }) => {
  const swiperRef = useRef(null);
  // Determine which data source to use
  const sliderImages = singleProjectData?.slider || singleServiceData?.slider;
  return (
    <div className="lg:p-[1rem] relative">
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination]}
        className="w-full h-[90vh] lg:rounded-2xl overflow-hidden"
      >
        {sliderImages?.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-full relative">
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
                style={{
                  backgroundImage: `url(${image})`,
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Left Arrow */}
      <button
        onClick={() => swiperRef.current?.slidePrev()}
        className="absolute lg:left-4 left-0 top-1/2 transform -translate-y-1/2 z-10 w-[2rem] h-[10rem] bg-[#23232380] flex justify-center items-center"
      >
        <img className="w-[1rem] h-[1.5rem]" src={arrow2} alt="Left" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => swiperRef.current?.slideNext()}
        className="absolute lg:right-4 right-0 top-1/2 transform -translate-y-1/2 z-10 w-[2rem] h-[10rem] bg-[#23232380] flex justify-center items-center"
      >
        <img
          className="w-[1rem] h-[1.5rem] rotate-180"
          src={arrow2}
          alt="Right"
        />
      </button>
    </div>
  );
};

export default SwiperImage;
