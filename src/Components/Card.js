import moment from "moment";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export const Card = ({ data, trending, index, media_type }) => {
  const imageURL = useSelector((state) => state.moiveoData.imageURL);
  const mediaType = data.media_type ?? media_type;
  const dateRaw = data?.release_date || data?.first_air_date;
  const dateLabel = dateRaw
    ? moment(dateRaw).format("MMMM Do YYYY")
    : "—";

  return (
    <Link
      to={"/" + mediaType + "/" + data.id}
      className="relative block w-full min-w-0 overflow-hidden rounded-lg bg-neutral-800/60 ring-1 ring-white/5 transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40 sm:hover:scale-105"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        {data?.poster_path ? (
          <img
            src={(imageURL || "https://image.tmdb.org/t/p/original") + data.poster_path}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-neutral-800 px-2 text-center text-sm text-neutral-500">
            image not found
          </div>
        )}

        <div className="absolute left-0 top-3">
          {trending && (
            <div className="rounded-r-full bg-black/60 py-1 pl-2 pr-3 text-xs backdrop-blur-xl sm:px-4 sm:text-sm">
              #{index} Trending
            </div>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-2 pb-2 pt-10 sm:px-3 sm:pb-3">
          <h2 className="line-clamp-2 text-base font-semibold text-white sm:line-clamp-1 sm:text-lg">
            {data?.title || data?.name}
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-300 sm:text-sm">
            <p className="min-w-0 flex-1 truncate">{dateLabel}</p>
            <p className="shrink-0 rounded-full bg-black/80 px-2 py-0.5 text-[11px] text-white sm:text-xs">
              Rating : {Number(data.vote_average).toFixed(1)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};
