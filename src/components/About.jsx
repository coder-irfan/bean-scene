import React from "react";

function About() {
  return (
    <>
      <section
        id="about"
        className="scroll-mt-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-around gap-8  px-4 py-16 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-16 lg:py-24 xl:py-28"
      >
        <img
          src="images/coffee_blast.webp"
          alt="coffee-blast"
          className="absolute left-0 bottom-0 md:-bottom-10 w-40 sm:w-60 lg:w-80 xl:w-auto"
        />
        <div className="max-w-[400px] md:max-w-[500px] lg:max-w-[600px] space-y-8 xl:space-y-12 text-center md:text-left z-20">
          <div className="space-y-4 md:space-y-6">
            <h2 className="text-h2 leading-tight font-bold text-colors-coffeeBrown">
              Discover the best coffee
            </h2>
            <p className="text-sm sm:text-base lg:text-lg">
              Bean Scene is a coffee shop that provides you with quality coffee
              that helps boost your productivity and helps build your mood.
              Having a cup of coffee is good, but having a cup of real coffee is
              greater. There is no doubt that you will enjoy this coffee more
              than others you have ever tasted.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 md:gap-6 font-semibold">
              <a href="#services" className="button hover:text-colors-darkGray">
                Learn More
              </a>
            </div>
          </div>
        </div>

        <img
          src="images/stylized-cup-coffee-out-coffee-beans-flat-lay.webp"
          alt="coffee beans"
          className="hidden md:flex w-80 lg:w-auto"
        />
      </section>
    </>
  );
}

export default About;
