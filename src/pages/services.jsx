import Banner from "../component/banner/Banner";
import { useTranslation } from "react-i18next";
import ServicesGrid from "../features/services/component/ServicesGrid";
import { useServicesPage } from "../features/services/hooks/useServicesPage";
import { useServicesGrid } from "../features/services/hooks/useServicesGrid";
import { useState } from "react";
import ScrollToTop from "../component/ScrollToTop/ScrollToTop";
import ErrorMessageNetwork from "../component/errorMessageNetwork/ErrorMessageNetwork";
import Loader from "../component/loader/loader";
import MetaHelmet from "../component/Meta/meta";
const Services = () => {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const {
    data: serviceDataPage,
    isLoading: serviceDataPageLoading,
    error: servicesDataError,
  } = useServicesPage();
  const {
    data: servicesDataGrid,
    isLoading: servicesDataGridLoading,
    error: servicesDataGridError,
  } = useServicesGrid(page);
  const hasError = servicesDataError || servicesDataGridError;
  if (hasError) {
    return <ErrorMessageNetwork />;
  }
  const combinedloading = serviceDataPageLoading || servicesDataGridLoading;
  if (combinedloading) {
    return <Loader />;
  }
  const meta = serviceDataPage?.data?.[0] || {};
  return (
    <div>
      <MetaHelmet title={meta.meta_title} description={meta.meta_description} />
      <ScrollToTop />
      <Banner image={serviceDataPage?.data[0]?.banner} title={t("Services")} />
      <ServicesGrid
        servicesDataGrid={servicesDataGrid}
        showPagination={true}
        title={false}
        background={false}
        customMargin="mt-[0rem]"
        customPadding="py-[0rem]"
        page={page}
        setPage={setPage}
        truncateDescription={true}
      />
    </div>
  );
};
export default Services;
