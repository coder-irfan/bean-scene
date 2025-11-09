import React from "react";

function Newsletter({ handleNotAvailable }) {
  return (
    <>
      <section className="px-4 overflow-hidden py-8 sm:px-6 sm:py-10 md:px-8 lg:px-16 lg:py-4 relative z-[50]">
        <img
          src="images/pngwing.webp"
          alt="saturn"
          className="absolute bottom-0 left-0 w-14 sm:w-20 md:w-24 lg:w-36 xl:w-52"
        />

        <img
          src="images/pngwing2.webp"
          alt="saturn"
          className="absolute bottom-0 right-0 w-14 sm:w-20 md:w-24 lg:w-36 xl:w-52"
        />
        <div className="px-4 py-6 lg:py-10 xl:py-16 rounded-lg">
          <div className="text-center space-y-6 sm:space-y-8 md:space-y-10 text-colors-white">
            <div className="">
              <h2 className="text-h2 font-semibold">Subscribe To Newsletter</h2>
              <p className="text-description text-colors-softOrange text-center max-w-2xl mx-auto">
                Don’t miss out on our latest news, updates, tips and special
                offers
              </p>
            </div>

            <div className="relative max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-6 py-2 md:py-3 outline-none text-colors-mediumGray rounded-full"
              />
              <button
                onClick={handleNotAvailable}
                className="button hover:text-colors-mediumGray absolute top-1/2 right-0 -translate-y-1/2"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Newsletter;
