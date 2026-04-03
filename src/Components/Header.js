import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.webp";
import user from "../assets/user.webp";
import { IoSearchOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import { navigation } from "../Constants/Navigation";

export const Header = () => {
  const location = useLocation();
  const remove = location?.search?.slice(3)?.split('%20')?.join(' ');
  const [inputValue, setInputValue] = useState(remove);
  const navigate = useNavigate();

  useEffect(() => {
    if (inputValue) {
      navigate(`/search?q=${inputValue}`);
    }
  }, [inputValue, navigate]);
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <header className="fixed top-0 w-full h-16 bg-black bg-opacity-50 z-40">
      <div className="container mx-auto px-3 flex items-center h-full">
        <Link to={"/"}>
          <img src={logo} alt="logo" width={120} />
        </Link>
        <nav className="hidden lg:flex items-center gap-1 ml-5">
          {navigation.map((nav, index) => {
            return (
              <div key={index}>
                <NavLink
                  key={nav.label}
                  to={nav.href}
                  className={({ isActive }) =>
                    `px-2 hover:text-neutral-100 ${isActive && "text-neutral-100"
                    }`
                  }
                >
                  {nav.label}
                </NavLink>
              </div>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-5">
          <form
            className="hidden items-center gap-2 lg:flex"
            onSubmit={handleSubmit}
          >
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              type="text"
              placeholder="Search here..."
              className="border-none bg-transparent px-4 py-1 outline-none"
            />
            <button
              type="submit"
              className="text-2xl text-white"
              aria-label="Search"
            >
              <IoSearchOutline />
            </button>
          </form>
          <div className="rounded-full overflow-hidden cursor-pointer active:scale-50 transition-all">
            <img src={user} alt="user_icon" className="w-9 h-9" />
          </div>
        </div>
      </div>
    </header>
  );
};
