import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import flag from "../../assets/images/global.png";
import i18next from "i18next";
import { useContext, useEffect} from "react";
import i18n from "../../i18n";
import { useTranslation } from "react-i18next";
import { MyContext } from "../store";

const Navbar = () => {
  const location = useLocation();
  const { language, setLanguage } = useContext(MyContext);
  const { t } = useTranslation();
  const currentPath = location.pathname;
  const fontFamily =
    i18next.language === "ar" ? "Lato, sans-serif" : "Cairo, sans-serif";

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
  useEffect(() => {
    const storedLanguage = localStorage.getItem("language") || "en";
    setLanguage(storedLanguage);
    i18next.changeLanguage(storedLanguage);
  }, [setLanguage]);

  const handleChange = () => {
    const newLang = language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
    localStorage.setItem("language", newLang);
    setLanguage(newLang);
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };
  return (
    <div className="container mx-auto">
      <div className="absolute top-8 z-30 w-[88.5%] px-8 h-[6rem] bg-white rounded-[2rem] flex items-center">
        <div className="flex w-full items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <img src={logo} alt="Logo" className="w-[20rem] h-[5rem]" />
          </Link>

          {/* Navigation Links */}
          <nav className="flex gap-x-8 text-[#333333] text-[1.2rem] font-[400] items-center">
            {navItems.map((item) => (
              <Link key={item.label} to={item.path}>
                <p className={isActive(item) ? "font-bold" : "font-normal"}>
                  {item.label}
                </p>
              </Link>
            ))}
          </nav>

          {/* Language Selector */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleChange(language === "en" ? "ar" : "en")}
          >
            <img src={flag} alt="Language" className="w-6 h-6 object-cover" />
            <p
              style={{ fontFamily }}
              className="text-[#333333] font-[400] text-[1.2rem]"
            >
              {language === "en" ? "العربية" : "ENG"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
