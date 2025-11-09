import React from "react";
const services = [
  {
    id: "1",
    img: "images/coffee-beans.webp",
    name: "Supreme Beans",
    details: "Beans that provides great taste",
  },
  {
    id: "2",
    img: "images/badge.webp",
    name: "High Quality",
    details: "We provide the highest qauality",
  },
  {
    id: "3",

    img: "images/coffee-cup.webp",
    name: "Macchiato",
    details: "Coffee like you have never tasted",
  },
  {
    id: "4",
    img: "images/best-price.webp",
    name: "Expresso",
    details: "Our Coffee prices are easy to afford",
  },
];

function Services({ handleNotAvailable }) {
  return (
    <>
      <section
        id="services"
        className="relative overflow-hidden px-4 py-8 sm:px-6 sm:py-14 md:px-8 md:py-20 lg:px-16 lg:py-16 scroll-mt-12"
      >
        <img
          src="images/coffee_blast1.webp"
          alt="coffee-blast"
          className="absolute right-0 -top-10 w-28 sm:w-52 lg:w-80 xl:w-auto"
        />
        <div className="space-y-4 md:space-y-8">
          <div className="space-y-2">
            <h2 className="text-h2 font-semibold text-center text-colors-coffeeBrown">
              Why are we different?
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-center font-medium">
              We don’t just make your coffee, we make your day!
            </p>
          </div>

          <hr className="border border-b-colors-cream" />

          <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col gap-4 md:gap-6 bg-colors-cream border border-colors-softOrange py-6 sm:py-8 md:py-10 px-2"
              >
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-14 sm:w-20 md:w-24 mx-auto"
                />

                <div className="relative space-y-6">
                  <div className="flex flex-col items-center gap-1 text-center">
                    <h3 className="text-h3 font-bold text-colors-coffeeBrown">
                      {service.name}
                    </h3>
                    <p className="max-w-52 text-xs sm:text-sm md:text-base lg:text-lg">
                      {service.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-center font-medium">
              Great ideas start with great coffee, Lets help you achieve that.
            </p>

            <div className="flex justify-center">
              <button
                onClick={handleNotAvailable}
                className="button hover:text-colors-darkGray"
              >
                Join Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
