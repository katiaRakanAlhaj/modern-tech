import i18next from "i18next";
const AboutLayout = ({
  image,
  title,
  heading,
  description,
  reverse = false,
  icon
}) => {
  const isEn = i18next.language === "en";

  return (
    <div className="container1 mx-auto lg:mt-[5rem] mt-[2rem]">
      <div
        dir={isEn ? (reverse ? "ltr" : "rtl") : reverse ? "rtl" : "ltr"}
        className={`grid lg:grid-cols-2 gap-y-8 gap-x-12 ${
          reverse ? "lg:flex-row-reverse" : ""
        }`}
      >
        <div>
          <img
            className="w-full lg:h-[27rem] h-[20rem] object-cover rounded-3xl"
            src={image}
            alt="About"
          />
        </div>
        <div
          dir={isEn ? "ltr" : "rtl"}
          className="flex justify-center flex-col"
        >
          <div className="flex gap-x-2 items-center">
            <img className="w-[2rem] h-[2rem]" src={icon} />
            <p className="text-[#333333] font-[400] text-[1.4rem]">{title}</p>
          </div>
          <div className="lg:space-y-6 space-y-2">
            <p className="text-[#333333] w-[90%] font-[700] lg:text-[2.4rem] md:text-[1.5rem] text-[1.5rem]">
              {heading}
            </p>
            <div className="h-[0.1rem] w-full bg-[#D6D6D6]" />
            {description?.split("\n")?.map((line) => (
              <p className="text-[1.1rem] text-[#333333] flex text-justify">{line}</p>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default AboutLayout;
