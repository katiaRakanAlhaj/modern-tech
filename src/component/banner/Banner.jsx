const Banner = ({ image, title }) => {
  return (
    <div className="lg:p-[1rem]">
      <div className={`w-full h-[70vh] relative`}>
        <div
          className="absolute  lg:rounded-2xl w-full h-full bg-cover -z-10 transition-all duration-700"
          style={{
            backgroundImage: `url(${image})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        />
        {/* Add this overlay div */}
        <div className="absolute lg:rounded-2xl w-full h-full bg-black/50 backdrop-blur-sm" />
        <div className="absolute flex justify-center items-center inset-0 font-[700] text-white lg:text-[2.3rem] text-[1.8rem]">
          {title}
        </div>
      </div>
    </div>
  );
};

export default Banner;
