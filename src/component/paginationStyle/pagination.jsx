import i18next from "i18next";
const Pagination = ({ currentPage, lastPage, onPageChange, links = null }) => {
  return (
    <div className="flex justify-center items-center px-4 mt-[3rem]">
      <div className="flex justify-center w-full overflow-x-auto">
        <nav className="isolate inline-flex space-x-1 md:space-x-0 rounded-md shadow-xs">
          <button
            disabled={currentPage === 1}
            onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
            className={`relative inline-flex items-center ${
              i18next.language == "en" ? "rounded-l-md" : "rounded-r-md"
            } px-2 py-2 ring-1 ring-gray-300 ring-inset ${
              currentPage === 1
                ? "text-gray-300 cursor-not-allowed bg-gray-100"
                : "text-gray-400 hover:bg-gray-50"
            }`}
          >
            {i18next.t("Previous")}
          </button>

          {/* Render page numbers */}
          {links
            ? // Render from links array if provided
              links.map((link, i) =>
                typeof link.label === "string" && /^\d+$/.test(link.label) ? (
                  <button
                    key={i}
                    onClick={() => onPageChange(Number(link.label))}
                    className={`relative inline-flex items-center px-3 py-2 text-sm font-semibold ring-1 ring-gray-300 ring-inset ${
                      link.active
                        ? "bg-primary text-white"
                        : "text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    {link.label}
                  </button>
                ) : null
              )
            : // Otherwise render simple number sequence
              Array.from({ length: lastPage }, (_, i) => i + 1).map(
                (pageNumber) => (
                  <button
                    key={pageNumber}
                    onClick={() => onPageChange(pageNumber)}
                    className={`relative inline-flex items-center px-3 py-2 text-sm font-semibold ring-1 ring-gray-300 ring-inset ${
                      pageNumber === currentPage
                        ? "bg-primary text-white"
                        : "text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    {pageNumber}
                  </button>
                )
              )}

          <button
            disabled={currentPage >= lastPage}
            onClick={() => {
              if (currentPage < lastPage) {
                onPageChange(currentPage + 1);
              }
            }}
            className={`relative inline-flex items-center ${
              i18next.language == "en" ? "rounded-r-md" : "rounded-l-md"
            } px-2 py-2 ring-1 ring-gray-300 ring-inset ${
              currentPage >= lastPage
                ? "text-gray-300 cursor-not-allowed bg-gray-100"
                : "text-gray-400 hover:bg-gray-50"
            }`}
          >
            {i18next.t("Next")}
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Pagination;
