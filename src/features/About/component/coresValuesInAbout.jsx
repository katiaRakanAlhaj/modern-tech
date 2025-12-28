import AboutLayout from "./AboutLayout";
const CoresValues = ({ AboutData }) => {
  return (
    <AboutLayout
    icon={AboutData?.data?.third_image_icon}
      image={AboutData?.data?.third_image}
      title={AboutData?.data?.third_image_title}
      heading={AboutData?.data?.third_image_sub_title}
      description={AboutData?.data?.third_image_description}
      reverse={true}
    />
  );
};
export default CoresValues;
