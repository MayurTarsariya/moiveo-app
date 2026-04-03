import { useRef } from "react";
import { Card } from "./Card";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

export const HorizontalScrollCard = ({
  data = [],
  heading,
  trending,
  media_type,
}) => {
  const containerRef = useRef();
  const handleNext = () => {
    containerRef.current.scrollLeft += 300;
  };
  const handlePrevious = () => {
    containerRef.current.scrollLeft -= 300;
  };
  if (!data.length) {
    return <div className="container mx-auto px-3 my-10 flex items-center justify-center"><h1 className="font-bold text-xl text-white">Loading...</h1></div>
  }
  return (
    <div className="mx-auto my-8 w-full max-w-7xl px-4 sm:my-10 sm:px-6 lg:px-8">
      <h2 className="mb-3 text-xl font-bold capitalize text-white sm:mb-4 sm:text-2xl">
        {heading}
      </h2>
      <div className="relative -mx-1 sm:mx-0">
        <div
          ref={containerRef}
          className="scrollbar-none relative z-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 sm:gap-5 lg:gap-6"
        >
          {data.map((data, index) => {
            return (
              <div
                key={data.id + "heading" + index}
                className="w-[42vw] max-w-[200px] shrink-0 snap-start sm:w-40 md:w-44 lg:w-[230px]"
              >
                <Card
                  data={data}
                  index={index + 1}
                  trending={trending}
                  media_type={media_type}
                />
              </div>
            );
          })}
        </div>
        <div className="absolute top-0 hidden lg:flex justify-between w-full h-full items-center">
          <button
            onClick={handlePrevious}
            className="bg-white p-1 text-black rounded-full -ml-2 z-10"
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={handleNext}
            className="bg-white p-1 text-black rounded-full -mr-2 z-10"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
};
