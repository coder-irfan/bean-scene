import React from "react";

function Clients() {
  return (
    <>
      <section
        id="clients"
        className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-14 md:px-8 md:py-20 lg:px-16 lg:py-24"
      >
        <img
          src="images/coffee_blast1.webp"
          alt="coffee-blast"
          className="absolute right-0 top-24 lg:top-20 w-28 sm:w-52 lg:w-80 xl:w-auto"
        />

        <img
          src="images/coffee_blast2.webp"
          alt="coffee-blast"
          className="absolute left-0 bottom-20 lg:bottom-10 w-28 sm:w-52 lg:w-80 xl:w-auto"
        />
        <div className="space-y-4 md:space-y-8">
          <div className="space-y-2">
            <h2 className="text-h2 font-semibold text-center text-colors-coffeeBrown">
              Our coffee perfection feedback
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-center font-medium">
              Our customers has amazing things to say about us
            </p>
          </div>

          <hr className="border border-b-colors-cream" />

          <div className="bg-colors-cream border-2 border-colors-softOrange p-4 lg:p-10 space-y-4 lg:space-y-6">
            <img
              src="images/qoute.webp"
              alt="qoute"
              className="w-10 sm:w-14 lg:w-auto"
            />
            <div className="text-center space-y-4 lg:space-y-6">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl lg:leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset.....
              </p>
              <h3 className="text-h3 font-bold text-colors-coffeeBrown">
                Jonny Thomas
              </h3>
              <span className="text-xs sm:text-sm md:text-base">
                Project Manager
              </span>
            </div>
            <img
              src="images/client.webp"
              alt="client"
              className="w-14 h-14 md:w-20 md:h-20 object-cover object-top rounded-2xl mx-auto shadow-[0_0_1rem] shadow-colors-lightBrown"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Clients;
