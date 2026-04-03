import axios from "axios";
import { useCallback, useLayoutEffect, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "../Components/Card";

export const SearchPage = () => {
  const location = useLocation();
  const [data, setData] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const navigate = useNavigate();
  const query = location?.search?.slice(3);

  useLayoutEffect(() => {
    const q = location.search?.slice(3);
    if (q) {
      setPageNumber(1);
      setData([]);
    }
  }, [location.search]);

  const fetchData = useCallback(async () => {
    if (!query) return;
    try {
      const response = await axios.get(`/search/multi`, {
        params: {
          query,
          page: pageNumber,
        },
      });
      setData((prev) => {
        return [...prev, ...response.data.results];
      });
    } catch (error) {
      console.log(error);
    }
  }, [query, pageNumber]);

  useEffect(() => {
    if (query) {
      fetchData();
    }
  }, [query, fetchData]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        setPageNumber((prev) => prev + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="pb-24 pt-20 sm:pt-16">
      <div className="sticky top-[70px] z-30 mb-4 md:my-4 px-4 sm:px-6 lg:hidden">
        <input
          className="w-full rounded-full border border-neutral-700 bg-white px-4 py-2.5 text-base text-neutral-900 placeholder:text-neutral-500 shadow-sm"
          type="text"
          value={query?.split("%20")?.join("")}
          placeholder="Search here..."
          onChange={(e) => navigate(`/search?q=${e.target.value}`)}
        />
      </div>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3 className="mb-4 md:my-4 text-xl font-semibold text-white sm:mb-5 sm:text-2xl">
          Search Results
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
          {data.map((searchData, index) => {
            return (
              <Card
                data={searchData}
                key={searchData.id + "search" + index}
                media_type={searchData.media_type}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
