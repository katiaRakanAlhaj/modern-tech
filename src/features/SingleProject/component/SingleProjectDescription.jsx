import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  EffectCoverflow,
  Pagination,
  Autoplay,
  Navigation,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination"; // Required for pagination
const SingleProjectDescription = ({ singleProjectData }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const fullscreenRef = useRef(null);

  const slides = singleProjectData?.images || [];

  // Disable scroll when fullscreen
  useEffect(() => {
    document.body.style.overflow = isFullscreen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isFullscreen]);

  // Close fullscreen when clicking outside
  const handleClickOutside = (event) => {
    if (
      fullscreenRef.current &&
      !fullscreenRef.current.contains(event.target)
    ) {
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    if (isFullscreen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isFullscreen]);

  const swiperParams = {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto", // auto fits multiple slides
    coverflowEffect: {
      rotate: 50,
      stretch: 50,
      depth: 200,
      modifier: 1,
      slideShadows: false,
    },
    pagination: {
      clickable: true,
    },
    loop: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    spaceBetween: 20,
    initialSlide: Math.floor(slides.length / 2),
    onSlideChange: (swiper) => {
      setActiveIndex(swiper.realIndex);
    },
  };

  const openFullscreen = (index) => {
    setActiveIndex(index);
    setIsFullscreen(true);
  };

  return (
    <div>
      <div className="container mx-auto mt-[2rem]">
        <h1 className="text-[#0D0D0D] font-[700] text-[2.3rem]">
          {singleProjectData?.title}
        </h1>
        {singleProjectData?.description?.split("\n")?.map((line) => (
          <p className="text-[#454545] font-[400] text-[1.2rem] mt-1 flex text-justify">{line}</p>
        ))}
      </div>

      {/* Main Swiper */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          perspective: "1000px",
        }}
      >
        <div style={{ position: "relative", width: "100%" }}>
          <Swiper
            {...swiperParams}
            modules={[EffectCoverflow, Pagination, Autoplay]}
            style={{
              width: "100%",
              padding: "60px 0",
            }}
          >
            {slides.map((url, index) => (
              <SwiperSlide
                key={index}
                style={{
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                  width: "20rem",
                  height: "24rem",
                  boxShadow: "0 15px 20px rgba(0, 0, 0, 0.3)",
                  borderRadius: "8px",
                  overflow: "hidden",
                  transformStyle: "preserve-3d",
                  transition: "transform 0.5s ease",
                  cursor: "pointer",
                }}
                onClick={() => openFullscreen(index)}
              >
                <img
                  src={url}
                  alt={`Slide ${index}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div
          ref={fullscreenRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            zIndex: 9999,
            display: "flex",
          }}
        >
          <button 
          className="absolute lg:top-[20px] z-10 lg:right-[20px]  bg-transparent border-none text-white text-[2rem] cursor-pointer p-[10px]"
            onClick={() => setIsFullscreen(false)}
          >
            ×
          </button>

          <Swiper
            style={{
              width: "100%",
              height: "100%",
            }}
            initialSlide={activeIndex}
            modules={[Navigation, Pagination, Autoplay]}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={20}
          >
            {slides.map((url, index) => (
              <SwiperSlide key={index} className="lg:px-[5rem] lg:py-[3rem]">
                <img
                  src={url}
                  alt={`Fullscreen Slide ${index}`}
                  className="w-full h-full object-cover rounded-3xl"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      <style jsx global>{`
        .swiper-pagination-bullet {
          background-color: #ececec !important;
          opacity: 1 !important;
          width: 8px;
          height: 8px;
          margin: 0 4px !important;
        }
        .swiper-pagination-bullet-active {
          background-color: #ef5ca2 !important;
        }
      `}</style>
    </div>
  );
};

export default SingleProjectDescription;
