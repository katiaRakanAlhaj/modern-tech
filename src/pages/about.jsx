import { useTranslation } from "react-i18next";
import videoImage from "../assets/images/videoImage.jpg";
import Banner from "../component/banner/Banner";
import { useAbout } from "../features/About/hooks/useAbout";
import VisionAbout from "../features/About/component/visionInAbout";
import MissionAbout from "../features/About/component/missionInAbout";
import AboutInHome from "../features/Home/component/aboutInHome";
import { useStatistic } from "../features/About/hooks/useStatistic";
import { useHomePage } from "../features/Home/hooks/useHomePage";
import MetaHelmet from "../component/Meta/meta";
import ScrollToTop from "../component/ScrollToTop/ScrollToTop";
import ErrorMessageNetwork from "../component/errorMessageNetwork/ErrorMessageNetwork";
import Loader from "../component/loader/loader";
import CoresValues from "../features/About/component/coresValuesInAbout";
const About = () => {
  const { t } = useTranslation();
  const {
    data: AboutData,
    isLoading: AboutDataLoading,
    error: AboutDataError,
  } = useAbout();
  const {
    data: statisticData,
    isLoading: statisticDataLoading,
    error: statisticDataError,
  } = useStatistic();
  const {
    data: homePageData,
    isLoading: homePageDataLoading,
    error: homePageDataError,
  } = useHomePage();
  const hasError = AboutDataError || statisticDataError || homePageDataError;
  if (hasError) {
    return <ErrorMessageNetwork />;
  }
  const combinedloading =
    AboutDataLoading || statisticDataLoading || homePageDataLoading;
  if (combinedloading) {
    return (
     <Loader/>
    );
  }
  return (
    <div>
      {AboutData?.data && (
        <MetaHelmet
          title={AboutData.data.meta_title}
          description={AboutData.data.meta_description}
        />
      )}
      <ScrollToTop />
      <Banner image={AboutData?.data?.banner} title={t("About Us")} height="60vh" />
      <AboutInHome
        homePageData={homePageData}
        statisticData={statisticData}
        AboutData={AboutData}
        background={false}
        customMargin="mt-[1rem]"
      />
      <VisionAbout AboutData={AboutData} />
      <MissionAbout AboutData={AboutData} />
      <CoresValues AboutData={AboutData}/>
    </div>
  );
};
export default About;
