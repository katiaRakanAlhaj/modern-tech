import { useState, useRef, useMemo } from "react";
import { Link } from "react-router-dom"; // Add this import
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { MdOutlineArrowOutward } from "react-icons/md";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
import { GoArrowUpLeft } from "react-icons/go";

const ProjectsHome = ({ projectsData }) => {
  console.log("projecstData", projectsData);
  const { t } = useTranslation();
  const [clickedSlide, setClickedSlide] = useState(null);
  const [hoveredSlide, setHoveredSlide] = useState(null);
  const [activeGroup, setActiveGroup] = useState(0);
  const swiperRef = useRef(null);

  // Prepare slider array from API data - now includes id
  const slider = useMemo(() => {
    return (
      projectsData?.data
        ?.filter((project) => project.slider?.[0])
        .map((project) => ({
          id: project.id, // Include the project id
          image: project.slider[0],
          description: project.title,
          color: project.color,
        })) || []
    );
  }, [projectsData]);

  const totalGroups = Math.ceil(slider.length / 4);

  const handleSlideClick = (index) => {
    setClickedSlide(index);
    setTimeout(() => setClickedSlide(null), 1000);
  };

  const handleSlideChange = () => {
    if (swiperRef.current) {
      const realIndex = swiperRef.current.realIndex;
      const newActiveGroup = Math.floor(realIndex / 4) % totalGroups;
      setActiveGroup(newActiveGroup);
    }
  };

  const goToGroup = (groupIndex) => {
    if (swiperRef.current) {
      const targetSlide = groupIndex * 4;
      swiperRef.current.slideTo(targetSlide);
    }
  };

  if (!slider || slider.length === 0) return null;

  return (
    <div className={`mt-[5rem] ${i18next.language === "ar" ? "rtl" : "ltr"}`}>
      <h1 className="font-[700] text-[#333333] text-[2.3rem] text-center mb-8">
        {t("Latest Projects")}
      </h1>

      <div className="w-full">
        <Swiper
          spaceBetween={0}
          slidesPerView={4}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={handleSlideChange}
          modules={[Autoplay]}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
        >
          {slider.map((slide, index) => (
            <SwiperSlide
              className={`${
                hoveredSlide !== null && hoveredSlide !== index
                  ? "slide-shifted"
                  : ""
              } ${hoveredSlide === index ? "slide-hovered" : ""}`}
              key={index}
              onClick={() => handleSlideClick(index)}
              onMouseEnter={() => setHoveredSlide(index)}
              onMouseLeave={() => setHoveredSlide(null)}
            >
              <Link to={`/project/${slide.id}`} className="block h-full">
                {" "}
                {/* Wrap content in Link */}
                <div className="relative h-[25rem]  overflow-visible group">
                  <div
                    className={`absolute inset-0 transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                      i18next.language === "en" ? "origin-left" : "origin-right"
                    } group-hover:scale-x-150 z-10`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.description}
                      className="w-full relative h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                    {/* <div
                      className={`absolute inset-0 backdrop-brightness-50 transition-opacity duration-300 ${
                        hoveredSlide === index ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ backgroundColor: slide.color }}
                    /> */}
                    {/* Color Overlay - Only shows when hovered */}
                    <div
                      className={`absolute inset-0 transition-opacity duration-300 ${
                        hoveredSlide === index ? "opacity-70" : "opacity-0"
                      }`}
                      style={{ backgroundColor: slide.color }}
                    />
                  </div>

                  {/* Text Container - Positioned independently */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                    <div className={`text-white text-[2.2rem] font-[700] transform transition-all duration-300 ${i18next.language == "en"? ' group-hover:translate-x-1/2' : ' group-hover:-translate-x-1/2'}`}>
                      {slide.description}
                    </div>
                  </div>

                  {/* Arrow Icon */}
                  {/* Arrow Icon - Updated to match text movement */}
                  <div
                    className={`w-[2rem] h-[2rem] text-white text-[1rem] flex items-center justify-center bg-[#00000080] absolute bottom-2 z-20 transition-all duration-300 ${
                      i18next.language === "en" ? "left-1/2" : "right-1/2"
                    } transform ${
                      i18next.language === "en"
                        ? "group-hover:translate-x-[calc(50%+4rem)]"
                        : "group-hover:-translate-x-[calc(50%+4rem)]"
                    }`}
                  >
                    {i18next.language == "en" ? (
                      <MdOutlineArrowOutward />
                    ) : (
                      <GoArrowUpLeft />
                    )}
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {totalGroups > 1 && (
          <div className="flex justify-center items-center mt-[2rem] gap-x-2">
            {Array.from({ length: totalGroups }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToGroup(index)}
                className={`w-[1rem] h-[1rem] rounded-full transition-colors ${
                  activeGroup === index ? "bg-primary" : "bg-gray-400"
                }`}
                aria-label={`Go to group ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <style jsx global>{`
        .swiper-slide {
          transition: transform 0.3s cubic-bezier(0.25, 0.1, 0.25, 1) !important;
          transform-origin: left center;
          position: relative;
        }

        .swiper-slide:hover {
          z-index: 20;
        }

        .ltr .swiper-slide:hover ~ .swiper-slide {
          transform: translateX(40%) !important;
        }

        .rtl .swiper-slide:hover ~ .swiper-slide {
          transform: translateX(-40%) !important;
        }

        @media (max-width: 1023px) {
          .swiper-slide:hover ~ .swiper-slide {
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
};
export default ProjectsHome;
