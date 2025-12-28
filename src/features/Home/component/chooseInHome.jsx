import camera from "../../../assets/images/camera.png";
import playIcon from "../../../assets/images/playIcon.png";
import { useState } from "react";
import { IoMdCloseCircle } from "react-icons/io";
import { useTranslation } from "react-i18next";
import i18next from "i18next";

const CHooseInHome = ({ homePageData, testimoniesData }) => {
  const { t } = useTranslation();
  const [showVideo, setShowVideo] = useState(false);

  // Generate numbers for the testimonies (01, 02, etc.)
  const numberedTestimonies = testimoniesData?.data?.map((item, index) => ({
    ...item,
    number: (index + 1).toString().padStart(2, "0"), // Formats as 01, 02, etc.
  }));

  return (
    <div className="lg:mt-[5rem] mt-[3rem] container1 mx-auto relative">
      <div className="grid lg:grid-cols-12 grid-cols-1 gap-x-14 lg:gap-y-0 gap-y-4">
        {/* first column */}
        <div className="lg:col-span-6 col-span-full">
          <div className="flex items-center gap-x-2">
            <img
              src={camera}
              className="w-[2rem] h-[2rem] object-cover"
              alt="camera icon"
            />
            <p className="text-[#333333] font-[400] text-[1.4rem]">
              {t("Why Choose Us")}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mt-[2rem]">
            {numberedTestimonies?.map((testimony) => (
              <div key={testimony.id} className="flex gap-x-4">
                <p className="numb2 text-primary text-[3rem] font-bold opacity-100">
                  {testimony.number}
                </p>
                <div>
                  <h1 className="text-[#000000] font-[700] text-[1.2rem]">
                    {testimony.name}
                  </h1>
                  {testimony?.description?.split("\n")?.map((line) => (
                    <p className="text-[#000000] text-[1rem] font-[400]">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* second column*/}
        <div className="lg:col-span-6 col-span-full relative">
          <div className="relative">
            {/* Video/image container */}
            <div className="relative">
              <div className="h-full w-full rounded-3xl bg-[#00000033] absolute inset-0"></div>
              {showVideo ? (
                <video
                  className="h-[33rem] w-full object-cover rounded-3xl"
                  controls
                  autoPlay
                >
                  <source
                    src={homePageData?.data?.testimony_video}
                    type="video/mp4"
                  />
                </video>
              ) : (
                <div
                  className="cursor-pointer"
                  onClick={() => setShowVideo(true)}
                >
                  <div className="h-full w-full rounded-3xl bg-[#00000033] absolute inset-0"></div>
                  <img
                    className="lg:h-[33rem] h-[25rem] w-full object-cover rounded-3xl"
                    src={homePageData?.data?.testimony_image}
                    alt="Testimonial preview"
                  />
                </div>
              )}
            </div>

            {/* Play button - only shown when video is hidden */}
            {!showVideo && (
              <button
                onClick={() => setShowVideo(true)}
                className="absolute flex items-center gap-x-2 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-transparent border-none outline-none cursor-pointer"
              >
                <img src={playIcon} alt="Play" className="w-[2.5rem] h-[2.5rem]" />
                <p className="text-[2rem] font-[500] text-nowrap text-white">
                  {t("Watch video")}
                </p>
              </button>
            )}
          </div>
        </div>
        {/* Close button - only shown when video is visible */}
      </div>
      {showVideo && (
        <button
          onClick={() => setShowVideo(false)}
          className={`absolute z-50 text-2xl text-white hover:text-gray-300 transition-colors ${
            i18next.language === "en" ? "right-1 top-1" : "left-1 top-1"
          }`}
        >
          <IoMdCloseCircle />
        </button>
      )}
    </div>
  );
};

export default CHooseInHome;
