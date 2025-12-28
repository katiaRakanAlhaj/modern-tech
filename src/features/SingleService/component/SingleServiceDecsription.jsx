const SingleServiceDescription = ({ singleServiceData }) => {
  const colSpansPattern = [
    "lg:col-span-2",
    "lg:col-span-4",
    "lg:col-span-2",
    "lg:col-span-2",
    "lg:col-span-2",
    "lg:col-span-4",
    "lg:col-span-4",
    "lg:col-span-2",
    "lg:col-span-2",
  ];
  const imagesWithColSpans =
    singleServiceData?.images?.map((imgUrl, index) => ({
      src: imgUrl,
      colSpan: colSpansPattern[index % colSpansPattern.length], // loop the pattern
    })) || [];

  return (
    <div className="mt-12 container mx-auto">
      <h1 className="text-3xl font-bold text-[#0D0D0D]">
        {singleServiceData?.title}
      </h1>
      {singleServiceData?.description?.split("\n")?.map((line) => (
        <p className="font-normal text-[#454545] text-xl mt-2 flex text-justify">{line}</p>
      ))}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-6 mt-12">
        {imagesWithColSpans.map((img, index) => (
          <div key={index} className={img.colSpan}>
            <img
              src={img.src}
              className="w-full h-[25rem] rounded-3xl object-cover"
              alt={`Service ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SingleServiceDescription;
