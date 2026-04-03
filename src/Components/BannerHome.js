import { useEffect, useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Loading } from "./Loading";

export const BannerHome = () => {
    const navigate = useNavigate();
    const bannerData = useSelector((state) => state.moiveoData.bannerData);
    const imageURL = useSelector((state) => state.moiveoData.imageURL);
    const [curImage, setCurImage] = useState(0);
    const handleNext = () => {
        if (curImage < bannerData.length - 1) {
            setCurImage((prev) => prev + 1);
        }
    };
    const handlePrevious = () => {
        if (curImage > 0) {
            setCurImage((prev) => prev - 1);
        }
    };
    useEffect(() => {
        if (!bannerData?.length) return;
        const interval = setInterval(() => {
            setCurImage((prev) =>
                prev < bannerData.length - 1 ? prev + 1 : 0
            );
        }, 5000);
        return () => clearInterval(interval);
    }, [bannerData.length]);
    if (!bannerData || bannerData.length === 0) {
        return <Loading />
    }
    return (
        <section className="w-full h-full">
            <div className="flex min-h-full max-h-[95vh] overflow-hidden">
                {bannerData.map((data, index) => {
                    return (
                        <div
                            key={data.id + 'bannerHome' + index}
                            className="min-w-full min-h-[450px] lg:min-h-full overflow-hidden relative group transition-all"
                            style={{ transform: `translateX(-${curImage * 100}%)` }}
                        >
                            <div className="w-full h-full">
                                <img
                                    src={(imageURL || "https://image.tmdb.org/t/p/original") + data.backdrop_path}
                                    alt="Main_IMG"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div className="absolute top-0 w-full h-full  items-center justify-between px-4 hidden group-hover:lg:flex">
                                <button
                                    className="bg-white p-1 rounded-full z-10 text-xl text-black"
                                    onClick={handlePrevious}
                                >
                                    <FaAngleLeft />
                                </button>
                                <button
                                    className="bg-white p-1 rounded-full z-10 text-xl text-black"
                                    onClick={handleNext}
                                >
                                    <FaAngleRight />
                                </button>
                            </div>
                            <div className="absolute top-0 w-full h-full bg-gradient-to-t from-neutral-900 to-transparent"></div>
                            <div className="container mx-auto">
                                <div className=" w-full absolute bottom-0 max-w-md px-3">
                                    <h2 className="font-bold text-2xl lg:text-4xl text-white drop-shadow-2xl">
                                        {data?.title || data?.name}
                                    </h2>
                                    <p className="text-ellipsis line-clamp-3 my-2">
                                        {data.overview}
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <p>Rating : {Number(data.vote_average).toFixed(1)}</p>
                                        <span>|</span>
                                        <p>View : {Number(data.popularity).toFixed(0)}</p>
                                    </div>
                                    <button onClick={() => navigate('/' + data?.media_type + '/' + data?.id)} className="bg-white px-4 py-2 text-black font-bold rounded mt-4 hover:bg-gradient-to-l from-red-700 to-orange-500 shadow-md transition-all hover:scale-105">
                                        Show More
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
