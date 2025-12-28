import { useEffect } from "react";
import Pagination from "../../../component/paginationStyle/pagination";
const OrganizationalStructureGrid = ({
  OrganizationalStructurePageData,
  page,
  setPage,
  OrganizationalStructureGridData,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);
  return (
    <div className="container mx-auto">
      <div className="text-[1.5rem] md:text-[2rem] flex justify-center text-center mt-[2rem]">
        <p className="w-full lg:w-[60%]">
          {OrganizationalStructurePageData?.data?.description}
        </p>
      </div>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-x-5 gap-y-8 mt-[2rem]">
        {OrganizationalStructureGridData?.data?.map(
          (OrganizationalStructureGridData, index) => {
            const lgColSpan =
              Math.floor(index / 4) % 2 === 1 && index % 4 === 2
                ? "lg:col-span-2"
                : "lg:col-span-1";

            const lgDisplay =
              Math.floor(index / 4) % 2 === 1 && index % 4 === 3
                ? "lg:hidden"
                : "";

            // Function to check if icon is a video file
            const isVideo = (url) => {
              if (!url) return false;
              return /\.(mp4|webm|ogg|mov|avi|mkv|flv|wmv)$/i.test(url);
            };

            return (
              <div
                key={index}
                style={{ boxShadow: "0px 0px 4px 0px #00000040" }}
                className={`${lgColSpan} ${lgDisplay} w-full h-[18rem] flex flex-col items-center justify-center text-center space-y-2 px-2 py-4 md:py-8 bg-white rounded-2xl`}
              >
                <div className="relative w-[6rem] h-[6rem] md:w-[8rem] md:h-[8rem]">
                  {isVideo(OrganizationalStructureGridData.icon) ? (
                    <video
                      src={OrganizationalStructureGridData.icon}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full"
                    />
                  ) : (
                    <img
                      src={
                        OrganizationalStructureGridData.icon ||
                        "/path-to-default-image.png"
                      }
                      alt={OrganizationalStructureGridData.title}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
                <p className="text-[#454545] w-[80%] font-[700] text-[1rem] md:text-[1.3rem]">
                  {OrganizationalStructureGridData.title}
                </p>
                <p className="font-[400] text-[#454545] text-[1rem]">
                  {OrganizationalStructureGridData.description}
                </p>
              </div>
            );
          }
        )}
      </div>
      {OrganizationalStructureGridData?.meta?.last_page > 1 && (
        <Pagination
          currentPage={page}
          lastPage={OrganizationalStructureGridData?.meta?.last_page}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};

export default OrganizationalStructureGrid;
