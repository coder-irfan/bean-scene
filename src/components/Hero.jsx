import React from "react";

function Hero() {
  return (
    <>
      <section
        id="home"
        className="flex justify-center items-center text-center lg:justify-start lg:items-start lg:text-start z-10 relative px-4 pt-40 pb-24 sm:px-6 sm:pt-52 sm:pb-48 md:px-8 lg:px-16 xl:pt-56 xl:pb-[8.2rem] text-colors-white"
      >
        <div className="max-w-[400px] md:max-w-[600px] xl:max-w-[700px] space-y-8 xl:space-y-12">
          <div className="space-y-2">
            <span className="text-subtitle">
              We’ve got your morning covered with
            </span>
            <h1 className="text-h1 font-heading leading-tight font-bold">
              Coffee
            </h1>
            <p className="text-sm sm:text-base lg:text-lg">
              It is best to start your day with a cup of coffee. Discover the
              best flavours coffee you will ever have. We provide the best for
              our customers.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 md:gap-6 font-semibold">
            <a href="#products" className="button">
              Order Now
            </a>
            <a
              href="#about"
              className="px-4 lg:px-5 py-1.5 lg:py-2 rounded-full text-sm md:text-base lg:text-lg font-normal hover:bg-colors-lightBrown
                border-2 border-colors-lightBrown hover:text-colors-darkGray transition-colors duration-300"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
