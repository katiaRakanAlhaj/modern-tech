import AboutLayout from "./AboutLayout";
const VisionAbout = ({ AboutData }) => {
  return (
    <AboutLayout
      icon={AboutData?.data?.image_icon}
      image={AboutData?.data?.image}
      title={AboutData?.data?.image_title}
      heading={AboutData?.data?.sub_title}
      description={AboutData?.data?.image_description}
      reverse={true}
    />
  );
};
export default VisionAbout;
