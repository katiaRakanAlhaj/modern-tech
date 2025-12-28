import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MdOutlineArrowOutward } from "react-icons/md";
import i18next from "i18next";
import { LuArrowUpLeft } from "react-icons/lu";

const AboutInHome = ({
  AboutData,
  statisticData,
  background,
  customMargin,
  homePageData,
}) => {
  const { t } = useTranslation();

  return (
    <div className="relative w-full overflow-hidden">
      {background && (
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `url(${homePageData?.data?.background_image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            opacity: 0.15,
          }}
        ></div>
      )}

      {/* Foreground content */}
      <div
        className={`relative container1 mx-auto ${customMargin} grid lg:grid-cols-12 md:grid-cols-12 grid-cols-1 py-16 px-4`}
      >
        {/* Left column */}
        <div className="lg:col-span-8 md:col-span-8 space-y-4">
          <div className="flex gap-x-2 items-center">
            <img className="w-[2rem] h-[2rem]" src={AboutData?.data?.icon} alt="Camera icon" />
            <p className="font-[400] text-[#333333] text-[1.4rem]">
              {AboutData?.data?.main_title}
            </p>
          </div>
          <p className="text-[#333333] font-[700] lg:text-[2.5rem] md:text-[1.5rem] text-[1.5rem]">
            {AboutData?.data?.title}
          </p>
          {AboutData?.data?.description?.split("\n")?.map((line) => (
            <p className="text-[#333333] font-[400] text-[1.1rem] lg:w-[70%] md:w-[70%] flex text-justify">
              {line}
            </p>
          ))}

          <Link to="/contact">
            <button className="w-[10rem] mt-4 gap-x-2 flex items-center justify-center h-[3rem] bg-primary rounded-full text-white font-[700] text-[1.1rem]">
              <p>{t("Contact us")}</p>
              <icon className="w-[1.5rem] h-[1.5rem] bg-white rounded-full text-primary flex justify-center items-center">
                {i18next.language == "en" ? (
                  <MdOutlineArrowOutward />
                ) : (
                  <LuArrowUpLeft />
                )}
              </icon>
            </button>
          </Link>
        </div>

        {/* Right column - Statistics */}
        <div className="lg:col-span-4 md:col-span-4 mt-8 lg:-mt-8">
          {statisticData?.data?.map((stat, index) => (
            <div key={stat.id || index}>
              <p
                style={{ fontFamily: "Cairo, sans-serif" }}
                className="numb text-[#EAEAEA] text-[4.5rem] font-extrabold opacity-100"
              >
                {stat.number}
              </p>
              <div className="w-[20rem] h-[0.1rem] bg-[#EAEAEA]"></div>
              <p className="text-[#333333] font-[700] text-[1.3rem]">
                {stat.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutInHome;
