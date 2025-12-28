import { useTechnology } from "../features/Home/hooks/useTechnology";
import { useHomePage } from "../features/Home/hooks/useHomePage";
import { useAbout } from "../features/About/hooks/useAbout";
import ServicesGrid from "../features/services/component/ServicesGrid";
import AboutInHome from "../features/Home/component/aboutInHome";
import CHooseInHome from "../features/Home/component/chooseInHome";
import ImageHome from "../features/Home/component/imageHome";
import ProjectsHome from "../features/Home/component/projectsInHome";
import { useStatistic } from "../features/About/hooks/useStatistic";
import { useTestimonies } from "../features/About/hooks/usetestimonies";
import { useAllProjects } from "../features/Projects/hooks/useProjectPage";
import MetaHelmet from "../component/Meta/meta";
import ScrollToTop from "../component/ScrollToTop/ScrollToTop";
import { useServicesGrid } from "../features/services/hooks/useServicesGrid";
import { useState } from "react";
import Loader from "../component/loader/loader";
import ErrorMessageNetwork from "../component/errorMessageNetwork/ErrorMessageNetwork";
import { useSlider } from "../features/Home/hooks/useSlider";
const Home = () => {
  const { page, setPage } = useState(1);
  const {
    data: sliderData,
    isLoading: sliderDataLoading,
    error: sliderDataError,
  } = useSlider();
  const {
    data: dataTechnology,
    isLoading: dataTechnologyLoading,
    error: dataTechnologyError,
  } = useTechnology();
  const {
    data: homePageData,
    isLoading: homePageDataLoding,
    error: homePageDataError,
  } = useHomePage();
  const {
    data: AboutData,
    isLoading: AboutDataLoading,
    error: AboutDataError,
  } = useAbout();
  const {
    data: statisticData,
    isLoading: statisticDataLoaing,
    error: statisticDataError,
  } = useStatistic();
  const {
    data: testimoniesData,
    isLoading: testimoniesDataLaoidng,
    error: testimoniesDataError,
  } = useTestimonies();
  const {
    data: projectsData,
    isLoading: projectsDataLoading,
    error: projectsDataError,
  } = useAllProjects();
  const {
    data: servicesDataGrid,
    isLoading: servicesDataGridLoading,
    error: servicesDataGridError,
  } = useServicesGrid(page);
  const hasError =
    dataTechnologyError ||
    homePageDataError ||
    AboutDataError ||
    statisticDataError ||
    projectsDataError ||
    servicesDataGridError ||
    sliderDataError||
    testimoniesDataError;

  if (hasError) {
    return <ErrorMessageNetwork />;
  }
  const combinedloading =
    dataTechnologyLoading ||
    homePageDataLoding ||
    AboutDataLoading ||
    statisticDataLoaing ||
    projectsDataLoading ||
    servicesDataGridLoading ||
    sliderDataLoading||
    testimoniesDataLaoidng;
  if (combinedloading) {
    return <Loader />;
  }
  return (
    <div>
      {homePageData?.data && (
        <MetaHelmet
          title={homePageData.data.meta_title}
          description={homePageData.data.meta_description}
        />
      )}
      <ScrollToTop />
      <ImageHome dataTechnology={dataTechnology} sliderData={sliderData} />
      <AboutInHome
        statisticData={statisticData}
        AboutData={AboutData}
        homePageData={homePageData}
        background={true}
        customMargin="lg:mt-[6rem] mt-[3rem]"
      />
      <CHooseInHome
        testimoniesData={testimoniesData}
        homePageData={homePageData}
      />
      <ServicesGrid
        truncateDescription={true}
        servicesDataGrid={servicesDataGrid}
        page={page}
        setPage={setPage}
        homePageData={homePageData}
        showPagination={false}
        title={true}
        background={true}
        customMargin="mt-[5rem]"
        customPadding="py-[4rem]"
      />
      <ProjectsHome projectsData={projectsData} />
    </div>
  );
};
export default Home;
