import SingleProjectDescription from "../features/SingleProject/component/SingleProjectDescription";
import videoImage from "../assets/images/videoImage.jpg";
import bannerImage from "../assets/images/bg.jpg";
import SwiperImage from "../component/Swiper/swiper";
import { useParams } from "react-router-dom";
import { useSingleProject } from "../features/SingleProject/hooks/useSingleProject";
import ScrollToTop from "../component/ScrollToTop/ScrollToTop";
import Loader from "../component/loader/loader";
import ErrorMessageNetwork from "../component/errorMessageNetwork/ErrorMessageNetwork";
const SingleProject = () => {
  const images = [videoImage, bannerImage, videoImage];
  const { id } = useParams();
  const {
    data: singleProjectData,
    isLoading: singleProjectDataLoading,
    error: singleProjectDataError,
  } = useSingleProject(id);
  const hasError = singleProjectDataError;
  if (hasError) {
    return <ErrorMessageNetwork />;
  }
  const combinedloading = singleProjectDataLoading;
  if (combinedloading) {
    return <Loader />;
  }
  return (
    <div>
      <ScrollToTop />
      <SwiperImage singleProjectData={singleProjectData} images={images} />
      <SingleProjectDescription singleProjectData={singleProjectData} />
    </div>
  );
};
export default SingleProject;
