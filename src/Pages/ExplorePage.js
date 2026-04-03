import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Card } from "../Components/Card";
import { Loading } from "../Components/Loading";

export const ExplorePage = () => {
  const params = useParams();
  const explore = params.explore;
  const [pageNumber, setPageNumber] = useState(1);
  const [data, setData] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const prevExploreRef = useRef(explore);

  useEffect(() => {
    const exploreChanged = prevExploreRef.current !== explore;
    prevExploreRef.current = explore;
    const pageToLoad = exploreChanged ? 1 : pageNumber;

    if (exploreChanged) {
      setPageNumber(1);
    }

    let cancelled = false;

    const load = async () => {
      try {
        const response = await axios.get(`/discover/${explore}`, {
          params: { page: pageToLoad },
        });
        if (cancelled) return;
        const results = response.data.results ?? [];
        setData((prev) =>
          pageToLoad === 1 ? results : [...prev, ...results]
        );
        setTotalPages(response.data.total_pages ?? 1);
      } catch (error) {
        console.log(error);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [explore, pageNumber]);

  useEffect(() => {
    const onScroll = () => {
      if (pageNumber >= totalPages) return;
      const { innerHeight, scrollY } = window;
      const docHeight = document.documentElement.offsetHeight;
      if (innerHeight + scrollY >= docHeight - 400) {
        setPageNumber((p) => (p < totalPages ? p + 1 : p));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pageNumber, totalPages]);

  if (!data || data.length === 0) {
    return <Loading />;
  }

  return (
    <div className="pb-24 pt-20 sm:pt-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3 className="mb-4 md:my-4 capitalize text-xl font-semibold text-white sm:mb-5 sm:text-2xl">
          Popular {explore}
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
          {data.map((exploreData, index) => (
            <Card
              data={exploreData}
              key={`${exploreData.id}-explore-${index}`}
              media_type={explore}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
