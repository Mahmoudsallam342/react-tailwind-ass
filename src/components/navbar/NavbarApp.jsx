import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function NavbarApp() {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    function handleScroll() {
      if (window.scrollY >= 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
    document.addEventListener("scroll", handleScroll);
    return () => {
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav
      className={`bgdark py-5 fixed top-0 right-0 left-0 transition-all duration-500 z-40 ${
        !isScrolled && "py-8"
      }`}
    >
      <div className="navbar flex justify-around  text-white uppercase">
        <div className="logo text-3xl font-extrabold">
          {" "}
          <NavLink to={""}>Start Framework</NavLink>
        </div>
        <div className="navLinks space-x-8 font-medium">
          <NavLink
            to={"/about"}
            className={({ isActive }) => (isActive ? "navStyle" : "")}
          >
            about
          </NavLink>
          <NavLink
            to={"/portfolio"}
            className={({ isActive }) => (isActive ? "navStyle" : "")}
          >
            portfolio
          </NavLink>
          <NavLink
            to={"/contact"}
            className={({ isActive }) => (isActive ? "navStyle" : "")}
          >
            contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default NavbarApp;
