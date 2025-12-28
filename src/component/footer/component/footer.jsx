import { Link, useLocation } from "react-router-dom";
import copyright from "../../../assets/images/Copyright.png";
import logo from "../../../assets/images/logo.png";
import { useTranslation } from "react-i18next";
import SocialIcons from "../../../features/Contact/component/socialIcon";
const Footer = ({ footerData, contactDataInfo }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const currentPath = location.pathname;
  // const menuItems = [
  //   { name: t("Home"), path: "/" },
  //   { name: t("About us"), path: "/about" },
  //   { name: t("Projects"), path: "/project" },
  //   { name: t("Services"), path: "/services" },
  //   {name:t("Organizational structure") , path:"/organizational"},
  //   { name: t("Contact us"), path: "/contact" },
  // ];
  const navItems = [
    { path: "/", label: t("Home") },
    { path: "/about", label: t("About us") },
    {
      path: "/project",
      label: t("Projects"),
      group: "/project",
      extra: "/singleProject",
    },
    {
      path: "/services",
      label: t("Services"),
      group: "/service",
      extra: "/singleService",
    },
    {
      path: "/organizational",
      label: t("Organizational structure"),
      group: "/organizational",
      extra: "/organizational",
    },
    { path: "/contact", label: t("Contact us") },
  ];

  const isActive = (item) => {
    if (item.group && currentPath.startsWith(item.group)) return true;
    if (item.extra && currentPath === item.extra) return true;
    return currentPath === item.path;
  };
  /* for active link */
  const getLinkClass = (path) =>
    currentPath === path ? "font-bold" : "font-[400]";
  return (
    <>
      <div>
        {/* Background */}
        <div className={`w-full h-[60vh] relative mt-[5rem]`}>
          <div
            className="absolute  lg:rounded-2xl w-full h-full bg-cover -z-10 transition-all duration-700"
            style={{
              backgroundImage: `url(${footerData?.data?.image})`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
          />
          {/* Add this overlay div */}

          {/* Desktop layout for md and up */}
          <div className="hidden md:flex flex-col justify-center items-center text-center w-full h-full px-8">
            <div className="flex flex-col space-y-16 items-center">
              <Link to="/">
                <img
                  className="w-[15rem] h-[4rem]"
                  src={footerData?.data?.logo}
                  alt="Logo"
                />
              </Link>
              <ul className="flex gap-8 text-[#333333] font-bold lg:text-[1.2rem] md:text-sm">
                {navItems.map((item) => (
                  <Link key={item.label} to={item.path}>
                    <li
                      className={isActive(item) ? "font-bold" : "font-normal"}
                    >
                      {item.label}
                    </li>
                  </Link>
                ))}
              </ul>
              <div className="flex">
                <SocialIcons
                  containerHeight="4rem"
                  containerWidth="4rem"
                  iconHeight="2rem"
                  iconWidth="2rem"
                  contactDataInfo={contactDataInfo}
                />
              </div>
            </div>
          </div>

          {/* Mobile layout for sm only */}
          <div className="flex md:hidden flex-col items-center justify-center text-center gap-6 w-full h-[60vh] px-4">
            <Link to="/">
              <img className="w-[10rem] h-[2.5rem]" src={logo} alt="Logo" />
            </Link>

            <ul className="flex flex-wrap justify-center gap-4 text-[#333333] font-bold text-sm">
              {navItems.map((item) => (
                <Link key={item.label} to={item.path}>
                  <li className={isActive(item) ? "font-bold" : "font-normal"}>
                    {item.label}
                  </li>
                </Link>
              ))}
            </ul>

            <div className="flex gap-x-4 justify-center">
              <SocialIcons
                containerHeight="2rem"
                containerWidth="2rem"
                iconHeight="1rem"
                iconWidth="1rem"
                contactDataInfo={contactDataInfo}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Copyright */}
      <div className="w-full h-[4rem] bg-[#181818] flex justify-center items-center text-center">
        <div className="flex gap-x-2 items-center text-center">
          <img className="w-[1.2rem] h-[1.2rem]" src={copyright} />
          <p className="text-white font-[400] text-[1rem]">
            {footerData?.data?.copy_right}
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
