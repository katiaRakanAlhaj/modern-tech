import Banner from "../component/banner/Banner";
import { useTranslation } from "react-i18next";
import ProjectsGrid from "../features/Projects/component/prjectsGrid";
import {
  useAllProjects,
  useProjectPage,
} from "../features/Projects/hooks/useProjectPage";
import { useState } from "react";
import ScrollToTop from "../component/ScrollToTop/ScrollToTop";
import Loader from "../component/loader/loader";
import ErrorMessageNetwork from "../component/errorMessageNetwork/ErrorMessageNetwork";
import MetaHelmet from "../component/Meta/meta";
const Projects = () => {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const {
    data: projectPageData,
    isLoading: projectPageDataLoading,
    error: projectPageDataError,
  } = useProjectPage();
  const {
    data: projectsGridData,
    isLoading: projectsGridDataLoading,
    error: projectsGridDataError,
  } = useAllProjects(page);
  const hasError = projectPageDataError || projectsGridDataError;
  if (hasError) {
    return <ErrorMessageNetwork />;
  }
  const combinedloading = projectPageDataLoading || projectsGridDataLoading;
  if (combinedloading) {
    return <Loader />;
  }
  const meta = projectPageData?.data?.[0] || {};
  return (
    <div>
      <MetaHelmet title={meta.meta_title} description={meta.meta_description} />
      <ScrollToTop />
      <Banner image={projectPageData?.data[0]?.banner} title={t("Projects")} />
      <ProjectsGrid
        projectsGridData={projectsGridData}
        page={page}
        setPage={setPage}
      />
    </div>
  );
};
export default Projects;
