import { useSelector } from "react-redux";
import { BannerHome } from "../Components/BannerHome";
import { HorizontalScrollCard } from "../Components/HorizontalScrollCard";
import { useFetch } from "../Hooks/useFetch";

export const Home = () => {
  const trendingData = useSelector((state) => state.moiveoData.bannerData);
  const { data: nowPlaying } = useFetch("/movie/now_playing");
  const { data: topRated } = useFetch("/movie/top_rated");
  const { data: popular } = useFetch("/movie/popular");
  const { data: onAir } = useFetch("/tv/on_the_air");

  return (
    <>
      <BannerHome />
      <HorizontalScrollCard
        heading={"Trending"}
        data={trendingData}
        trending={true}
      />
      <HorizontalScrollCard
        heading={"Now Playing"}
        data={nowPlaying}
        media_type={"movie"}
      />
      <HorizontalScrollCard
        heading={"Top Rated"}
        data={topRated}
        media_type={"movie"}
      />
      <HorizontalScrollCard
        heading={"Popular"}
        data={popular}
        media_type={"movie"}
      />
      <HorizontalScrollCard
        heading={"On The Air"}
        data={onAir}
        media_type={"tv"}
      />
    </>
  );
};
