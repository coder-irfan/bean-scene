import React from "react";

function Benefit({ handleNotAvailable }) {
  return (
    <>
      <section
        id="benefits"
        className="relative flex flex-col md:flex-row items-center justify-around gap-8 px-4 py-16 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-16 lg:py-10 z-[50] scroll-mt-32"
      >
        <div className="max-w-[400px] md:max-w-[500px] lg:max-w-[600px] space-y-8 xl:space-y-12 text-center md:text-left">
          <div className="space-y-4 md:space-y-6 text-colors-white">
            <h2 className="text-h2 leading-tight font-bold">
              Get a chance to have an Amazing morning
            </h2>
            <p className="text-sm sm:text-base lg:text-lg max-w-[400px]">
              We are giving you are one time opportunity to experience a better
              life with coffee.
            </p>
            <div className="flex justify-center md:justify-start">
              <button onClick={handleNotAvailable} className="button">
                Join Now
              </button>
            </div>
          </div>
        </div>

        <img
          src="images/cup.webp"
          alt="coffee beans"
          className="hidden md:flex w-40 lg:w-60 xl:w-auto"
        />
      </section>
    </>
  );
}

export default Benefit;
