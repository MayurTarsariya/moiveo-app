import { BiSolidMoviePlay } from "react-icons/bi";
import { GoHomeFill } from "react-icons/go";
import { IoSearchOutline } from "react-icons/io5";
import { PiTelevisionFill } from "react-icons/pi";

export const navigation = [
    {
        label: "TV Shows",
        href: "tv",
        icon: <PiTelevisionFill />,
    },
    {
        label: "Movies",
        href: "movie",
        icon: <BiSolidMoviePlay />,
    },
];
export const mobileNavigation = [
    {
        label: "Home",
        href: "/",
        icon: <GoHomeFill />,
    },
    ...navigation,
    {
        label: 'Search',
        href: '/search',
        icon: <IoSearchOutline />
    }
];