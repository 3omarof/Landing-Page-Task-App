import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [isopen, setIsopen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const handleScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 fixed top-0 md:top-5 left-1/2 -translate-x-1/2 w-[100%] md:w-[85%] lg:w-2/3 md:rounded-full shadow-lg z-50">
      <div className="md:flex justify-between items-center">
      <div className="flex justify-between">
          <div className="nav-logo text-xl font-bold">Task App</div>
        

        <span
          onClick={() => setIsopen(!isopen)}
          className="text-2xl cursor-pointer md:hidden"
        >
          <i className={`fa-solid ${isopen ? "fa-xmark" : "fa-bars"}`}></i>
        </span>
      </div>

        <div className="nav-links">
          <ul
            className={`
              ${
                isopen
                  ? "flex flex-col gap-4 w-full  py-6 rounded-lg bg-opacity-50 md:static md:flex-row md:bg-transparent md:py-0"
                  : "hidden md:flex"
              } 
              gap-8 text-lg font-medium transition-all duration-300
            `}
          >
            <li>
              <a
                href="#home"
                onClick={() => setIsopen(false)}
                className={`transition ${
                  active === "home"
                    ? "text-yellow-300 font-bold"
                    : "hover:text-yellow-300"
                }`}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#features"
                onClick={() => setIsopen(false)}
                className={`transition ${
                  active === "features"
                    ? "text-yellow-300 font-bold"
                    : "hover:text-yellow-300"
                }`}
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#reviews"
                onClick={() => setIsopen(false)}
                className={`transition ${
                  active === "reviews"
                    ? "text-yellow-300 font-bold"
                    : "hover:text-yellow-300"
                }`}
              >
                Reviews
              </a>
            </li>
            <li>
              <a
                href="#plans"
                onClick={() => setIsopen(false)}
                className={`transition ${
                  active === "plans"
                    ? "text-yellow-300 font-bold"
                    : "hover:text-yellow-300"
                }`}
              >
                Plans
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
