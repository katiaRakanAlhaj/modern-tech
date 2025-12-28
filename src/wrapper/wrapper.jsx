import { Outlet } from "react-router-dom";
import Navbar from "../component/Navbar/Navbar";
import Footer from "../component/footer/component/footer";
import NavbarMobile from "../component/Navbar/NavbarMobile";
import { useFooter } from "../component/footer/hooks/useFooter";
import { useContactInfo } from "../features/Contact/hooks/useContactInfo";
import ScrollToTop from "../component/ScrollToTop/ScrollToTop";
function Wrapper() {
  const {data:footerData} = useFooter();
  const {data:contactDataInfo} = useContactInfo();
  return (
    <div className="size-full relative">
      {/* <ScrollToTop /> */}
       <div className="hidden lg:flex">
        <Navbar />
      </div>
      <div className="lg:hidden md:block">
        <NavbarMobile />
      </div>
      <ScrollToTop/>
      <Outlet />
      <Footer contactDataInfo = {contactDataInfo} footerData = {footerData}/>
    </div>
  );
}
export default Wrapper;
