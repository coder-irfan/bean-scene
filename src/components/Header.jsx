import React, { useState } from "react";
import { FaTimes, FaBars } from "react-icons/fa";

function Header({ handleNotAvailable }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="relative text-colors-white">
        <div
          className="2xl:max-w-[100rem] mx-auto px-4 sm:px-6 md:px-8 py-3 md:py-4 lg:px-16 fixed top-0 right-0 left-0 z-[60]
          transition-color duration-300 bg-colors-darkGray bg-opacity-80"
        >
          <div
            className={`md:hidden fixed w-screen h-screen opacity-80 inset-0 bg-black transition-all duration-700 z-20
            ${
              isOpen
                ? "translate-x-0 delay-100 pointer-events-auto"
                : "translate-x-full delay-200 pointer-events-none"
            }`}
          ></div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="images/logo.webp"
                alt="logo"
                className="w-9 h-9 lg:w-10 lg:h-10"
              />
              <p className="text-2xl md:text-3xl font-medium font-heading">
                Bean Scene
              </p>
            </div>

            <div className="z-50">
              <nav
                className={`md:relative fixed top-0 right-0 h-full w-4/5 md:left-0 sm:w-2/3 transition-all duration-700 pt-24 pr-6 md:pr-0 md:pt-0
                md:h-auto md:w-auto md:translate-x-0 bg-colors-softOrange md:bg-transparent space-y-4 md:space-y-0 text-colors-darkGray md:text-colors-white ${
                  isOpen ? "translate-x-0" : "translate-x-full"
                }`}
              >
                <ul className="flex flex-col md:flex-row items-end md:items-center gap-4 lg:gap-6 text-base lg:text-lg font-medium">
                  <li className="hover-link">
                    <a href="#home" className="">
                      Home
                    </a>
                  </li>
                  <li className="h-[0.06rem] w-full bg-colors-mediumGray md:hidden"></li>
                  <li className="hover-link">
                    <a href="#menu" className="">
                      Menu
                    </a>
                  </li>
                  <li className="h-[0.05rem] w-full bg-colors-mediumGray md:hidden"></li>
                  <li className="hover-link">
                    <a href="#benefits" className="">
                      Benefits
                    </a>
                  </li>
                  <li className="h-[0.05rem] w-full bg-colors-mediumGray md:hidden"></li>
                  <li className="hover-link">
                    <a href="#clients" className="">
                      Clients
                    </a>
                  </li>
                  <li className="h-[0.05rem] w-full bg-colors-mediumGray md:hidden"></li>
                  <li className="hover-link">
                    <a href="#contact" className="">
                      Contact
                    </a>
                  </li>
                  <li className="h-[0.05rem] w-full bg-colors-mediumGray md:hidden"></li>
                </ul>

                {isOpen && (
                  <div
                    className="absolute top-0 right-5 sm:right-6 text-[1.4rem] md:hidden border border-colors-darkGray rounded-md p-1"
                    onClick={() => setIsOpen(false)}
                  >
                    <FaTimes
                      aria-label="Close Menu"
                      className="cursor-pointer text-colors-darkGray"
                    />
                  </div>
                )}
              </nav>
            </div>

            <div
              className="hidden sm:flex items-center gap-3 lg:gap-4 sm:pr-12 md:pr-0
            "
            >
              <button
                onClick={handleNotAvailable}
                className="px-4 lg:px-5 py-1.5 lg:py-2 rounded-full text-sm md:text-base lg:text-lg font-normal hover:bg-colors-lightBrown
                border-2 border-colors-lightBrown hover:text-colors-darkGray transition-colors duration-300"
              >
                Sign In
              </button>

              <button onClick={handleNotAvailable} className="button">
                Sign Up
              </button>
            </div>
          </div>
          {!isOpen && (
            <div
              className="absolute top-3.5 right-5 sm:right-6 text-[1.4rem] md:hidden border border-colors-white rounded-md p-1"
              onClick={() => setIsOpen(true)}
            >
              <FaBars
                aria-label="Open Menu"
                className="cursor-pointer text-colors-white"
              />
            </div>
          )}
        </div>
      </header>
    </>
  );
}

export default Header;
