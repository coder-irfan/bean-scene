import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Services from "./components/Services";
import Benefit from "./components/Benefit";
import Clients from "./components/Clients";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import { Slide, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

function App() {
  const handleNotAvailable = () => {
    toast.error("Currently Not Available.");
  };

  return (
    <>
      <div className="bg-hero-bg bg-colors-darkGray bg-cover bg-no-repeat bg-top relative">
        <Header handleNotAvailable={handleNotAvailable} />
        <Hero handleNotAvailable={handleNotAvailable} />
        <div className="absolute z-0 inset-0 h-full bg-colors-darkGray bg-opacity-75 lg:bg-opacity-70" />
      </div>

      <About />
      <Menu handleNotAvailable={handleNotAvailable} />
      <Services handleNotAvailable={handleNotAvailable} />

      <div className="bg-benefit-bg bg-colors-darkGray bg-cover bg-no-repeat bg-top relative">
        <Benefit handleNotAvailable={handleNotAvailable} />
        <div className="absolute z-0 inset-0 h-full bg-colors-coffeeBrown bg-opacity-80" />
      </div>

      <Clients />

      <div className="bg-subscribe-bg bg-colors-darkGray bg-cover bg-no-repeat bg-top relative">
        <Newsletter handleNotAvailable={handleNotAvailable} />
        <div className="absolute z-0 inset-0 h-full bg-colors-coffeeBrown bg-opacity-80" />
      </div>

      <div className="bg-footer-bg bg-colors-darkGray bg-cover bg-no-repeat bg-center relative">
        <Footer handleNotAvailable={handleNotAvailable} />
        <div className="absolute z-0 inset-0 h-full bg-colors-coffeeBrown bg-opacity-85" />
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        transition={Slide}
        toastStyle={{
          margin: "0.2rem",
          maxWidth: "90vw",
          fontSize: "0.9rem",
        }}
        containerStyle={{
          padding: "0.5rem",
        }}
      />
    </>
  );
}

export default App;
