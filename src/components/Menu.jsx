import React from "react";
const products = [
  {
    id: "1",
    img: "images/cup-coffee.webp",
    name: "Cappuccino",
    details: "Coffee 50% | Milk 50%",
    price: "$8.50",
  },
  {
    id: "2",
    img: "images/cup-coffee1.webp",
    name: "Chai Latte",
    details: "Coffee 50% | Milk 50%",
    price: "$8.50",
  },
  {
    id: "3",

    img: "images/cup-coffee2.webp",
    name: "Macchiato",
    details: "Coffee 50% | Milk 50%",
    price: "$8.50",
  },
  {
    id: "4",
    img: "images/cup-coffee3.webp",
    name: "Expresso",
    details: "Coffee 50% | Milk 50%",
    price: "$8.50",
  },
];

function Menu({ handleNotAvailable }) {
  return (
    <>
      <section
        id="menu"
        className="px-4 py-8 sm:px-6 sm:py-14 md:px-8 md:py-20 lg:px-16 lg:py-16 scroll-mt-10"
      >
        <div className="space-y-4 md:space-y-8">
          <div className="space-y-2">
            <h2 className="text-h2 font-semibold text-center text-colors-coffeeBrown">
              Enjoy a new blend of coffee style
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-center font-medium">
              Explore all flavours of coffee with us. There is always a new cup
              worth experiencing
            </p>
          </div>

          <hr className="border border-b-colors-cream" />

          <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col gap-2 bg-colors-cream border border-colors-softOrange"
              >
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full object-cover h-40 sm:h-52 md:h-64 lg:h-72"
                />

                <div className="relative space-y-2 lg:space-y-6 p-2 xl:p-4 xl:pb-10">
                  <div className="flex flex-col items-center gap-2">
                    <h3 className="text-h3 font-bold text-colors-coffeeBrown">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-colors-mediumGray md:text-base">
                      {product.details}
                    </p>
                    <span className="md:text-lg xl:text-xl font-heading font-extrabold text-colors-coffeeBrown">
                      {product.price}
                    </span>
                  </div>
                  <div className="flex justify-center xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:top-1/2 xl:translate-y-1/2">
                    <button
                      onClick={handleNotAvailable}
                      className="button hover:text-colors-darkGray"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Menu;
