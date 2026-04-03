import { Link } from "react-router-dom";

export const Footer = () => {
    return (
        <footer className="text-center bg-neutral-600 bg-opacity-35 text-neutral-400 py-2">
            <div className="flex items-center justify-center gap-4">
                <Link>About</Link>
                <Link>Contact</Link>
            </div>
            <p className="text-sm">Created By Moiveo</p>
        </footer>
    );
};
