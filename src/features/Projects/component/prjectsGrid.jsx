import { useEffect } from "react";
import { MdOutlineArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";
import Pagination from "../../../component/paginationStyle/pagination";
const ProjectsGrid = ({ projectsGridData, page, setPage }) => {
  const projects = projectsGridData?.data || [];
  const meta = projectsGridData?.meta || {};
  const paginationLinks = meta?.links || [];

  // Scroll to top whenever page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div className="container mx-auto mt-[2rem]">
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
        {projects.map((project) => (
          <Link to={`/project/${project.id}`} key={project.id}>
            <div className="relative group">
              <img
                className="w-full h-[29rem] object-cover filter grayscale transition-all duration-300 group-hover:grayscale-0"
                src={project.slider[0]}
                alt={project.title}
              />
              <span className="absolute inset-0 flex justify-center items-center text-center font-[700] text-white text-[2.2rem] transition-all duration-300 group-hover:top-40">
                {project.title}
              </span>
              <div className="w-[3rem] h-[3rem] bg-[#00000080] absolute left-1/2 transform -translate-x-1/2 bottom-8 text-white text-[1.5rem] flex items-center justify-center transition-all duration-300 group-hover:rotate-45 group-hover:bg-primary">
                <MdOutlineArrowOutward />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {meta?.last_page > 1 && (
        <Pagination
          currentPage={page}
          lastPage={meta.last_page}
          onPageChange={setPage}
          links={paginationLinks}
        />
      )}
    </div>
  );
};

export default ProjectsGrid;
