import { useEffect, useState } from "react";
import React from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import Contacts from "../pages/Contacts";

const Navbar = () => {
  const [openModel, setOpenModel] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoddedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoddedIn") === "true" || false,
  );

  useEffect(() => {
    document.body.style.overflow = openModel ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [openModel]);

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem("isLoddedIn") === "true");
    };

    checkLogin();
    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  const handleLoginClick = () => {
    if (location.pathname === "/contact") {
      navigate("/");
      setTimeout(() => setOpenModel(true), 100);
    } else {
      setOpenModel(true);
    }
  };

  const handleLogOut = () => {
    localStorage.removeItem("isLoddedIn");
    setIsLoggedIn(false);
  };

  const NavLinkActivate = (isActive) => {
    return isActive
      ? "after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-full after:h-1 after:bg-blue-400 after:rounded-full text-blue-400"
      : "text-gray-800";
  };

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/service", label: "Services" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <>
      <div className="flex justify-between items-center border-b border-gray-400 bg-amber-50 py-3 px-4 md:px-10 lg:px-28">

        {/* Logo */}
        <div className="relative inline-block">
          <h2 className="text-xl md:text-3xl lg:text-4xl font-bold tracking-wide bg-linear-to-r from-amber-800 via-amber-600 to-amber-800 bg-clip-text text-transparent">
            Infyle
          </h2>
          <div className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-amber-600 to-transparent rounded-full"></div>
        </div>

        
        <div className="flex items-center gap-4 md:gap-6 lg:gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm md:text-lg font-semibold relative ${NavLinkActivate(isActive)}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

     
        {isLoddedIn ? (
          <button
            onClick={handleLogOut}
            className="bg-linear-to-r from-amber-600 to-amber-800 text-amber-50 border border-black px-4 md:px-8 py-2 text-sm md:text-base font-semibold rounded-sm hover:scale-105 transition whitespace-nowrap"
          >
            LogOut
          </button>
        ) : (
          <button
            onClick={handleLoginClick}
            className="bg-linear-to-r from-amber-600 to-amber-800 text-amber-50 border border-black px-4 md:px-8 py-2 text-sm md:text-base font-semibold rounded-sm hover:scale-105 transition whitespace-nowrap"
          >
            Login
          </button>
        )}
      </div>

      {openModel && (
        <div className="fixed inset-0 flex justify-center items-center z-50 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md px-4">
            <Contacts setOpenModel={setOpenModel} />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;