import ContactSection from "../features/Contact/component/contactSection";
import Banner from "../component/banner/Banner";
import { useTranslation } from "react-i18next";
import { useContactInfo } from "../features/Contact/hooks/useContactInfo";
import MetaHelmet from "../component/Meta/meta";
import ScrollToTop from "../component/ScrollToTop/ScrollToTop";
import Loader from "../component/loader/loader";
import ErrorMessageNetwork from "../component/errorMessageNetwork/ErrorMessageNetwork";
const Contact = () => {
  const { t } = useTranslation();
  const {
    data: contactDataInfo,
    isLoading: contactDataInfoLoading,
    error: contactDataInfoError,
  } = useContactInfo();
  if (contactDataInfoError) {
    return <ErrorMessageNetwork />;
  }
  const combinedloading = contactDataInfoLoading;
  if (combinedloading) {
    return <Loader />;
  }
  return (
    <div>
      {contactDataInfo?.data && (
        <MetaHelmet
          title={contactDataInfo.data.meta_title}
          description={contactDataInfo.data.meta_description}
        />
      )}
      <ScrollToTop />
      <Banner image={contactDataInfo?.data?.banner} title={t("Contact Us")} />
      <ContactSection contactDataInfo={contactDataInfo} />
    </div>
  );
};
export default Contact;
