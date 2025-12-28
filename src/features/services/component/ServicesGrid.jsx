import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
import { useEffect } from "react";
import cameraSecurity from "../../../assets/images/securityCanmera.png";
import Pagination from "../../../component/paginationStyle/pagination";
const generateSecondaryColor = (primaryColor) => {
  let hex = primaryColor.replace("#", "");

  // Convert to HSL (better for color manipulation)
  let r = parseInt(hex.substring(0, 2), 16) / 255;
  let g = parseInt(hex.substring(2, 4), 16) / 255;
  let b = parseInt(hex.substring(4, 6), 16) / 255;

  // Convert to HSL
  let max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  let h,
    s,
    l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    let d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  // Increase lightness by 30%
  l = Math.min(1, l + 0.3);

  // Convert back to RGB
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  if (s === 0) {
    r = g = b = l; // achromatic
  } else {
    let q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    let p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  return `#${Math.round(r * 255)
    .toString(16)
    .padStart(2, "0")}${Math.round(g * 255)
    .toString(16)
    .padStart(2, "0")}${Math.round(b * 255)
    .toString(16)
    .padStart(2, "0")}`;
};
const ServicesGrid = ({
  homePageData,
  showPagination,
  title,
  background,
  customMargin,
  customPadding,
  servicesDataGrid,
  page,
  setPage,
  truncateDescription,
}) => {
  const { t } = useTranslation();

  const serviceItems = servicesDataGrid?.data || [];
  const meta = servicesDataGrid?.meta || {};
  // Scroll to top whenever page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);
  return (
    <div
      className={`relative h-full ${customPadding} w-full overflow-hidden ${customMargin}`}
    >
      {/* Background and title code remains the same */}
      {background && (
        <>
          <div
            className="absolute inset-0 -z-10"
            style={{
              backgroundImage: `url(${homePageData?.data?.background_image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
          <div className="absolute inset-0 bg-[#B0B0B0] opacity-80 -z-10" />
        </>
      )}

      <div className="container1 mx-auto">
        {title && (
          <>
            <div className="flex gap-x-2 items-center justify-center">
              <img
                className="w-[1.5rem] h-[1.5rem]"
                src={cameraSecurity}
                alt="Camera"
              />
              <p className="text-[1.4rem] text-[#333333] font-[700]">
                {t("Services")}
              </p>
            </div>
            <div className="font-[700] text-[#333333] text-center flex justify-center lg:text-[2.3rem] md:text-[1.5rem] text-[1.5rem]">
              <p className="lg:w-[40%]">
                {(() => {
                  const fullText = homePageData?.data?.service_sub_title || "";
                  const words = fullText.split(" ");
                  const firstTwo = words.slice(0, 2).join(" ");
                  const rest = words.slice(2).join(" ");
                  return (
                    <>
                      <span className="text-primary">{firstTwo}</span>
                      {rest && <span className="text-[#333333]"> {rest}</span>}
                    </>
                  );
                })()}
              </p>
            </div>
          </>
        )}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-8 mt-[2rem]">
          {serviceItems.map((service) => {
            const secondaryColor = generateSecondaryColor(service.color);
            return (
              <Link to={`/service/${service.id}`} key={service.id}>
                <div className="relative group box h-[26rem] rounded-3xl overflow-hidden bg-white shadow-md">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out z-0"
                    style={{
                      background: `linear-gradient(to top, ${service.color} 0%, ${secondaryColor} 100%)`,
                    }}
                  />
                  {/* Rest of your card content remains the same */}
                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <div className="relative h-[12rem] overflow-hidden">
                        <img
                          src={service.slider?.[0]}
                          className="w-full h-full object-cover rounded-t-3xl transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>

                      <div
                        style={{
                          background:
                            "linear-gradient(270deg, #EF5CA2 0%, #89355D 100%)",
                        }}
                        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[3.5rem] h-[3.5rem] rounded-full flex justify-center items-center"
                      >
                        <div className="relative w-[2rem] h-[2rem]">
                          {/\.(mp4|webm|ogg|mov|avi|mkv|flv|wmv)$/i.test(
                            service.icon
                          ) ? (
                            <video
                              src={service.icon}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="w-full h-full object-contain mix-blend-screen"
                            />
                          ) : (
                            <img
                              src={service.icon}
                              alt="icon"
                              className="w-full h-full object-contain mix-blend-screen"
                            />
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="text-center mt-[2.5rem] space-y-2 px-3">
                      <h1 className="text-[#333333] group-hover:text-white font-[700] text-[1rem]">
                        {service.title}
                      </h1>
                      <p
                        className={`font-[400] group-hover:text-white text-[#525252] text-[1rem] ${
                          truncateDescription ? "line-clamp-2" : ""
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>

                    <div className="px-[1rem] mt-[1rem]">
                      <div className="w-full h-[0.1rem] bg-[#D4D4D4]"></div>
                    </div>

                    <div className="mt-[1rem] flex justify-between px-[1rem] pb-[1rem]">
                      <p className="text-primary group-hover:text-white text-[1rem] font-[400]">
                        {t("Discover More")}
                      </p>
                      <div className="w-[1.3rem] h-[1.3rem] group-hover:text-primary group-hover:bg-white rounded-full flex items-center justify-center text-white bg-primary">
                        {i18next.language === "en" ? (
                          <BsArrowRight />
                        ) : (
                          <BsArrowLeft />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        {/* Pagination */}
        {showPagination && (
          <>
            {meta?.last_page > 1 && (
              <Pagination
                currentPage={page}
                lastPage={meta.last_page}
                onPageChange={setPage}
                links={meta.links}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ServicesGrid;
