import project from "../../../assets/images/project.jpg";
const ProjectsImage = () => {
  return (
    <div className="p-[1rem]">
      <div className="w-full h-[60vh] relative">
        <div
          className="absolute rounded-2xl w-full h-full bg-cover -z-10 transition-all duration-700"
          style={{
            backgroundImage: `url(${project})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        />
        <div 
          className="absolute rounded-2xl w-full h-full bg-black/50 backdrop-blur-sm"
        />
        <div className="absolute flex justify-center items-center inset-0 text-white font-[700] text-[2rem]">Projects</div>
      </div>
    </div>
  );
};

export default ProjectsImage;