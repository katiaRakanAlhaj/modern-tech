import i18next from "i18next";
import Banner from "../component/banner/Banner";
import OrganizationalStructureGrid from "../features/Organizational_structure/component/OrganizationalStructureGrid";
import { useOrganizationalStructurePage } from "../features/Organizational_structure/hooks/UseOrganizationalStructurePage";
import Loader from "../component/loader/loader";
import ErrorMessageNetwork from "../component/errorMessageNetwork/ErrorMessageNetwork";
import MetaHelmet from "../component/Meta/meta";
import ScrollToTop from "../component/ScrollToTop/ScrollToTop";
import { useOrganizationalStructureGrid } from "../features/Organizational_structure/hooks/UseOrganizationalStructureGrid";
import { useState } from "react";
const OrganizationalStructure = () => {
  const [page, setPage] = useState(1);
  const {
    data: OrganizationalStructurePageData,
    isLoading: OrganizationalStructurePageDataLoading,
    error: OrganizationalStructurePageDataError,
  } = useOrganizationalStructurePage();
  const {
    data: OrganizationalStructureGridData,
    isLoading: OrganizationalStructureGridDataLoading,
    error: OrganizationalStructureGridDataError,
  } = useOrganizationalStructureGrid(page);
  const combinedloading =
    OrganizationalStructurePageDataLoading ||
    OrganizationalStructureGridDataLoading;
  const hasError =
    OrganizationalStructurePageDataError ||
    OrganizationalStructureGridDataError;
  if (combinedloading) {
    return <Loader />;
  }
  if (hasError) {
    return <ErrorMessageNetwork />;
  }
  return (
    <div>
      {OrganizationalStructurePageData?.data && (
        <MetaHelmet
          title={OrganizationalStructurePageData?.data?.meta_title}
          description={OrganizationalStructurePageData?.data?.meta_description}
        />
      )}
      <ScrollToTop />
      <Banner
        image={OrganizationalStructurePageData?.data?.banner}
        title={i18next.t("Organizational structure")}
      />
      <OrganizationalStructureGrid
        page={page}
        setPage={setPage}
        OrganizationalStructurePageData={OrganizationalStructurePageData}
        OrganizationalStructureGridData={OrganizationalStructureGridData}
      />
    </div>
  );
};
export default OrganizationalStructure;
