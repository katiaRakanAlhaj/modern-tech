import React, { useState, useEffect, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../../assets/images/logo.png";
import { useTranslation } from "react-i18next";
import flag from "../../assets/images/global.png";
import { MyContext } from "../store";
import i18next from "i18next";
import i18n from "../../i18n";
const NavbarMobile = () => {
  const fontFamily =
    i18next.language === "ar" ? "Lato, sans-serif" : "Cairo, sans-serif";

  const { t } = useTranslation();
  const { language, setLanguage } = useContext(MyContext);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname;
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

  const toggleMobileMenu = () => {
    setTimeout(() => {
      setIsMobileMenuOpen((prev) => !prev);
    }, 300);
  };

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isMobileMenuOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [isMobileMenuOpen]);

  const handleNavigate = () => navigate("/");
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
    <div className="absolute z-20 w-full bg-transparent">
      {/* Header */}
      <div className="flex justify-between items-center">
        {!isMobileMenuOpen && (
          <img
            onClick={handleNavigate}
            src={logo}
            alt="Logo"
            className={`h-[3rem] w-auto object-cover absolute z-10 cursor-pointer mt-4 px-2`}
          />
        )}
        <div className="flex-grow" />
        <button
          onClick={toggleMobileMenu}
          className={`text-3xl z-30 text-white mt-4 px-2`}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        style={{ maxHeight: "100%", overflowY: "auto" }}
        className={`fixed inset-0 bg-primary flex flex-col items-start p-5 transition-all duration-500 ease-linear ${
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-y-4 mt-4 text-white text-[1rem] font-[400]">
          {navItems.map((item) => (
            <Link key={item.label} to={item.path} onClick={toggleMobileMenu}>
              <p className={isActive(item) ? "font-bold" : "font-normal"}>
                {item.label}
              </p>
            </Link>
          ))}
        </div>
        {/* Language Selector */}
        <div
          className="flex items-center gap-2  cursor-pointer mt-4"
          onClick={() => handleChange(language === "en" ? "ar" : "en")}
        >
          <img
            src={flag}
            alt="Language"
            className="w-6 h-6 object-cover filter invert brightness-0"
          />
          <p
            style={{ fontFamily }}
            className="text-white font-[400] text-[1.2rem]"
          >
            {language === "en" ? "العربية" : "ENG"}
          </p>
        </div>
      </div>
    </div>
  );
};
export default NavbarMobile;
