import React from "react";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

function Footer({ handleNotAvailable }) {
  return (
    <>
      <footer
        id="contact"
        className="px-4 pt-12 pb-6 sm:px-6 md:pt-14 md:pb-8 md:px-8 lg:pt-20 lg:pb-10 xl:pt-24 lg:px-16 space-y-6 md:space-y-8 xl:space-y-10 relative z-[50] text-colors-white"
      >
        <div className="flex flex-col lg:flex-row justify-center lg:justify-between items-center lg:items-start text-center lg:text-left gap-10">
          <div className="space-y-3 lg:space-y-5 max-w-md lg:max-w-xs flex flex-col items-center justify-center lg:items-start lg:justify-start lg:text-left">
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
            <p className="text-sm">
              Bean Scene is simply dummy text of the printing and typesetting
              industry. Bean Scene has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>
            <div className="">
              <ul className="flex items-center gap-2 lg:text-lg text-colors-darkGray">
                <li className="bg-colors-lightBrown p-2 rounded-full hover:bg-colors-orange transition-colors duration-300">
                  <a href="https://instagram.com" target="_blank" className="">
                    <FaInstagram />
                  </a>
                </li>
                <li className="bg-colors-lightBrown p-2 rounded-full hover:bg-colors-orange transition-colors duration-300">
                  <a href="https://facebook.com" target="_blank" className="">
                    <FaFacebook />
                  </a>
                </li>
                <li className="bg-colors-lightBrown p-2 rounded-full hover:bg-colors-orange transition-colors duration-300">
                  <a href="https://linkedin.com" target="_blank" className="">
                    <FaLinkedinIn />
                  </a>
                </li>
                <li className="bg-colors-lightBrown p-2 rounded-full hover:bg-colors-orange transition-colors duration-300">
                  <a href="https://youtube.com" target="_blank" className="">
                    <FaYoutube />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-2 lg:space-y-5">
            <h3 className="text-h3 font-medium">About</h3>
            <ul className="space-y-2 lg:space-y-3 text-sm xl:text-base">
              <li className="">
                <a href="#" className="hover-link">
                  Menu
                </a>
              </li>
              <li className="">
                <a href="#" className="hover-link">
                  Features
                </a>
              </li>
              <li className="">
                <a href="#" className="hover-link">
                  News & Blogs
                </a>
              </li>
              <li className="">
                <a href="#" className="hover-link">
                  Help & Supports
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-2 lg:space-y-5">
            <h3 className="text-h3 font-medium">Company</h3>
            <ul className="space-y-2 lg:space-y-3 text-sm xl:text-base">
              <li className="">
                <a href="#" className="hover-link">
                  How we work
                </a>
              </li>
              <li className="">
                <a href="#" className="hover-link">
                  Terms of service
                </a>
              </li>
              <li className="">
                <a href="#" className="hover-link">
                  Pricing
                </a>
              </li>
              <li className="">
                <a href="#" className="hover-link">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-2 lg:space-y-5 max-w-sm">
            <h3 className="text-h3 font-medium">Contact Us</h3>
            <ul className="space-y-2 lg:space-y-3 text-sm xl:text-base">
              <li className="">
                Akshya Nagar 1st Block 1st Cross, Rammurthy nagar,
                Bangalore-560016
              </li>
              <li className="">+1 202-918-2132</li>
              <li className="">beanscene@mail.com</li>
            </ul>
          </div>
        </div>

        <hr className="" />

        <div className="flex items-center justify-between text-xs sm:text-sm md:text-base gap-2">
          <p className="">© {new Date().getFullYear()} all right reserved.</p>
          <p className="">
            Developed by{" "}
            <span className="text-colors-lightBrown underline">
              <a
                href="https://coder-irfan-portfolio.onrender.com"
                target="_blank"
              >
                Coder Irfan
              </a>
            </span>
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
