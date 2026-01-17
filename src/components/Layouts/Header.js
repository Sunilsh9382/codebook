import { Link } from "react-router-dom";
import Logo from "../../assets/Logo.png";
import { useEffect, useState } from "react";
import { Search } from "../Sections/Search";
import { DropdownLoggedIn } from "../Elements/DropdownLoggedIn";

export const Header = () => {
  const [dark, setDark] = useState(
    JSON.parse(localStorage.getItem("dark")) || false
  );

  useEffect(() => {
    localStorage.setItem("dark", JSON.stringify(dark));
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const [show, setShow] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  return (
    <header>
      <nav className="bg-white dark:bg-gray-900">
        <div className="border-b border-slate-200 dark:border-b-0 flex flex-wrap justify-between items-center mx-auto max-w-screen-xl px-4 md:px-6 py-2">
          <Link
            to="/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img src={Logo} className="h-7" alt="CodeBook Logo" />
            <span className="self-center text-xl text-heading font-semibold whitespace-nowrap dark:text-slate-200">
              ECodeBook
            </span>
          </Link>
          <div className="flex items-center space-x-6 rtl:space-x-reverse">
            <span
              onClick={() => setDark(!dark)}
              className="cursor-pointer text-xl text-gray-700 dark:text-white  bi bi-gear-wide-connected"
            ></span>
            <span
              onClick={() => setShow(!show)}
              className="cursor-pointer text-xl text-gray-700 dark:text-white  bi bi-search"
            ></span>
            <Link to="/cart " className="text-gray-700 dark:text-white">
              <span className="text-2xl bi bi-cart-fill relative">
                <span className="text-white text-sm absolute -top-1 left-2.5 bg-rose-500 px-1 rounded-full">
                  0
                </span>
              </span>
            </Link>
           
            <span onClick={()=>setDropdown(!dropdown)} className="cursor-pointer text-xl text-gray-700 dark:text-white  bi bi-person-circle"></span>
             {dropdown && <DropdownLoggedIn />}
          </div>
        </div>
      </nav>
      {show && <Search />}
    </header>
  );
};
