import SingleServiceDescription from "../features/SingleService/component/SingleServiceDecsription";
import SwiperImage from "../component/Swiper/swiper";
import { useParams } from "react-router-dom";
import { useSingleService } from "../features/SingleService/hooks/useSingleService";
import Loader from "../component/loader/loader";
import ErrorMessageNetwork from "../component/errorMessageNetwork/ErrorMessageNetwork";
import ScrollToTop from "../component/ScrollToTop/ScrollToTop";
const SingleServcie = () => {
  const { id } = useParams();
  const {
    data: singleServiceData,
    isLoading: singleServiceDataLoading,
    error: singleServiceDataError,
  } = useSingleService(id);
  const hasError = singleServiceDataError;
  if (hasError) {
    return <ErrorMessageNetwork />;
  }
  const combinedloading = singleServiceDataLoading;
  if (combinedloading) {
    return <Loader />;
  }
  return (
    <div>
      <ScrollToTop />
      <SwiperImage singleServiceData={singleServiceData} />
      <SingleServiceDescription singleServiceData={singleServiceData} />
    </div>
  );
};
export default SingleServcie;
