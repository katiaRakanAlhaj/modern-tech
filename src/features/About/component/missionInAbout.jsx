import AboutLayout from "./AboutLayout";
const MissionAbout = ({ AboutData }) => {
  return (
    <AboutLayout
    icon={AboutData?.data?.second_image_icon}
      image={AboutData?.data?.second_image}
      title={AboutData?.data?.second_image_title}
      heading={AboutData?.data?.second_image_sub_title_title}
      description={AboutData?.data?.second_image_description}
      reverse={false}
    />
  );
};
export default MissionAbout;
