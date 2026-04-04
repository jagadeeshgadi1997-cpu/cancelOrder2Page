import React from "react";

const ProductCard = () => {
  return (
    <div className="max-w-7xl mx-auto py-20 px-10 md:px-30 ">
      <div className="flex flex-col gap-6">


        {/* CARD 1 */}
        <div className="flex flex-col lg:flex-row items-start justify-between p-3 sm:p-4 bg-zinc-100 gap-3 sm:gap-4">
          {/* Image Section */}
          <div className="w-full  lg:w-1/4 shrink-0">
            <img
              src="https://test.mmlaasesmed.dk/images/uploads/202412110745-2240009012.webp"
              alt="Product"
              className="w-full h-56 sm:h-64 lg:h-auto object-contain rounded"
            />
          </div>

          {/* Card Section */}
          <div className="w-full lg:w-3/4 lg:relative lg:h-70 group">
            {/* Expanding Card */}
            <div
              className="
            w-full bg-white
            lg:absolute lg:top-0 lg:left-0
            transition-all duration-500 ease-in-out
            lg:h-full lg:group-hover:h-80
            z-10 group-hover:shadow-2xl lg:group-hover:translate-y-1
          "
            >
              <div className="flex flex-col lg:flex-row py-4 sm:py-6">
                {/* Left Section */}
                <div className="w-full lg:w-2/3 lg:border-r border-zinc-300 px-4 sm:px-5 lg:px-6 pb-4 lg:pb-0">
                  {/* Title row */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h1 className="text-base sm:text-xl lg:text-2xl font-semibold leading-tight">
                      MMLoqz
                    </h1>
                    <span className="text-xs sm:text-sm text-zinc-500 whitespace-nowrap">
                      16013933
                    </span>
                  </div>

                  {/* Product name */}
                  <div className="mt-3 border-b border-zinc-300 pb-2">
                    <p className="font-semibold text-sm sm:text-base leading-snug">
                      Cylinder oval SmartLock ST-10 rsl MMLoqz
                    </p>
                  </div>

                  {/* Expandable description */}
                  <div
                    className="
                  mt-2 text-xs sm:text-sm text-zinc-600
                  max-h-0 opacity-0 overflow-hidden
                  transition-all duration-500 ease-in-out
                  group-hover:max-h-40 group-hover:opacity-100
                "
                  >
                    <p className="pt-1 pb-2">
                      This is additional product information that becomes
                      visible when you hover over the card. It expands smoothly
                      downward.
                    </p>
                  </div>

                  {/* Specs */}
                  <div className="flex justify-between mt-3 border-b border-zinc-300 pb-2 text-xs sm:text-sm">
                    <span className="text-zinc-500">Overflade</span>
                    <span className="font-medium">Rustfrit look</span>
                  </div>

                  <div className="flex justify-between mt-2 sm:mt-3 border-b border-zinc-300 pb-2 text-xs sm:text-sm">
                    <span className="text-zinc-500">Bredde mm</span>
                    <span className="font-medium">Cylindere</span>
                  </div>

                  <div className="flex justify-between mt-2 sm:mt-3 border-b border-zinc-300 pb-2 text-xs sm:text-sm">
                    <span className="text-zinc-500">Hojde mm</span>
                    <span className="font-medium">No</span>
                  </div>
                </div>

                {/* Right Section */}
                <div className="w-full lg:w-1/3 px-4 sm:px-5 lg:px-6 mt-4 lg:mt-0 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs sm:text-sm text-zinc-500">
                      Pris Ekskl. moms
                    </p>

                    <h2 className="text-xl sm:text-2xl mt-1 sm:mt-3 font-semibold leading-tight">
                      2.570,00 DKK{" "}
                      <span className="text-xs sm:text-sm text-zinc-500 font-normal">
                        /None
                      </span>
                    </h2>

                    <button className="bg-yellow-400 w-full text-sm sm:text-base font-semibold rounded p-2.5 sm:p-3 mt-3 sm:mt-4 hover:bg-yellow-500 active:bg-yellow-600 transition cursor-pointer">
                      Læg i kurv
                    </button>
                  </div>

                  {/* Stock status */}
                  <div className="space-y-2 text-xs sm:text-sm pb-2">
                    <div className="flex items-center gap-2">
                      <div className="bg-green-500 w-2 h-2 rounded-full flex-shrink-0" />
                      <p>Skib inden for 3 ugedage</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="bg-green-500 w-2 h-2 rounded-full flex-shrink-0" />
                      <p className="font-semibold">På lager 2 stk</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* CARD 2 */}
        <div className="flex flex-col lg:flex-row items-start justify-between p-3 sm:p-4 bg-zinc-100 gap-3 sm:gap-4">
          {/* Image Section */}
          <div className="w-full lg:w-1/4 shrink-0">
            <img
              src="https://test.mmlaasesmed.dk/images/uploads/202412110745-2240009012.webp"
              alt="Product"
              className="w-full h-56 sm:h-64 lg:h-auto object-contain rounded"
            />
          </div>

          {/* Card Section */}
          <div className="w-full lg:w-3/4 lg:relative lg:h-70 group">
            {/* Expanding Card */}
            <div
              className="
      w-full bg-white
      lg:absolute lg:top-0 lg:left-0
      transition-all duration-500 ease-in-out
      lg:h-full lg:group-hover:h-80
      z-10 group-hover:shadow-2xl lg:group-hover:translate-y-1
    "
            >
              <div className="flex flex-col lg:flex-row py-4 sm:py-6">
                {/* Left Section */}
                <div className="w-full lg:w-2/3 lg:border-r border-zinc-300 px-4 sm:px-5 lg:px-6 pb-4 lg:pb-0">
                  {/* Title row */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h1 className="text-base sm:text-xl lg:text-2xl font-semibold leading-tight">
                      MMLoqz
                    </h1>
                    <span className="text-xs sm:text-sm text-zinc-500 whitespace-nowrap">
                      16013933
                    </span>
                  </div>

                  {/* Product name */}
                  <div className="mt-3 border-b border-zinc-300 pb-2">
                    <p className="font-semibold text-sm sm:text-base leading-snug">
                      Cylinder oval SmartLock ST-10 rsl MMLoqz
                    </p>
                  </div>

                  {/* Expandable description */}
                  <div
                    className="
            mt-2 text-xs sm:text-sm text-zinc-600
            max-h-0 opacity-0 overflow-hidden
            transition-all duration-500 ease-in-out
            group-hover:max-h-40 group-hover:opacity-100
          "
                  >
                    <p className="pt-1 pb-2">
                      This is additional product information that becomes
                      visible when you hover over the card. It expands smoothly
                      downward.
                    </p>
                  </div>

                  {/* Specs */}
                  <div className="flex justify-between mt-3 border-b border-zinc-300 pb-2 text-xs sm:text-sm">
                    <span className="text-zinc-500">Overflade</span>
                    <span className="font-medium">Rustfrit look</span>
                  </div>

                  <div className="flex justify-between mt-2 sm:mt-3 border-b border-zinc-300 pb-2 text-xs sm:text-sm">
                    <span className="text-zinc-500">Bredde mm</span>
                    <span className="font-medium">Cylindere</span>
                  </div>

                  <div className="flex justify-between mt-2 sm:mt-3 border-b border-zinc-300 pb-2 text-xs sm:text-sm">
                    <span className="text-zinc-500">Hojde mm</span>
                    <span className="font-medium">No</span>
                  </div>
                </div>

                {/* Right Section */}
                <div className="w-full lg:w-1/3 px-4 sm:px-5 lg:px-6 mt-4 lg:mt-0 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs sm:text-sm text-zinc-500">
                      Pris Ekskl. moms
                    </p>

                    <h2 className="text-xl sm:text-2xl mt-1 sm:mt-3 font-semibold leading-tight">
                      2.570,00 DKK{" "}
                      <span className="text-xs sm:text-sm text-zinc-500 font-normal">
                        /None
                      </span>
                    </h2>

                    <button className="bg-yellow-400 w-full text-sm sm:text-base font-semibold rounded p-2.5 sm:p-3 mt-3 sm:mt-4 hover:bg-yellow-500 active:bg-yellow-600 transition cursor-pointer">
                      Læg i kurv
                    </button>
                  </div>

                  {/* Stock status */}
                  <div className="space-y-2 text-xs sm:text-sm pb-2">
                    <div className="flex items-center gap-2">
                      <div className="bg-green-500 w-2 h-2 rounded-full flex-shrink-0" />
                      <p>Skib inden for 3 ugedage</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="bg-green-500 w-2 h-2 rounded-full flex-shrink-0" />
                      <p className="font-semibold">På lager 2 stk</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* CARD 3 */}
        <div className="flex flex-col lg:flex-row items-start justify-between p-3 sm:p-4 bg-zinc-100 gap-3 sm:gap-4">
          {/* Image Section */}
          <div className="w-full lg:w-1/4 shrink-0">
            <img
              src="https://test.mmlaasesmed.dk/images/uploads/202412110745-2240009012.webp"
              alt="Product"
              className="w-full h-56 sm:h-64 lg:h-auto object-contain rounded"
            />
          </div>

          {/* Card Section */}
          <div className="w-full lg:w-3/4 lg:relative lg:h-70 group">
            {/* Expanding Card */}
            <div
              className="
            w-full bg-white
            lg:absolute lg:top-0 lg:left-0
            transition-all duration-500 ease-in-out
            lg:h-full lg:group-hover:h-80
            z-10 group-hover:shadow-2xl lg:group-hover:translate-y-1
          "
            >
              <div className="flex flex-col lg:flex-row py-4 sm:py-6">
                {/* Left Section */}
                <div className="w-full lg:w-2/3 lg:border-r border-zinc-300 px-4 sm:px-5 lg:px-6 pb-4 lg:pb-0">
                  {/* Title row */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h1 className="text-base sm:text-xl lg:text-2xl font-semibold leading-tight">
                      MMLoqz
                    </h1>
                    <span className="text-xs sm:text-sm text-zinc-500 whitespace-nowrap">
                      16013933
                    </span>
                  </div>

                  {/* Product name */}
                  <div className="mt-3 border-b border-zinc-300 pb-2">
                    <p className="font-semibold text-sm sm:text-base leading-snug">
                      Cylinder oval SmartLock ST-10 rsl MMLoqz
                    </p>
                  </div>

                  {/* Expandable description */}
                  <div
                    className="
                  mt-2 text-xs sm:text-sm text-zinc-600
                  max-h-0 opacity-0 overflow-hidden
                  transition-all duration-500 ease-in-out
                  group-hover:max-h-40 group-hover:opacity-100
                "
                  >
                    <p className="pt-1 pb-2">
                      This is additional product information that becomes
                      visible when you hover over the card. It expands smoothly
                      downward.
                    </p>
                  </div>

                  {/* Specs */}
                  <div className="flex justify-between mt-3 border-b border-zinc-300 pb-2 text-xs sm:text-sm">
                    <span className="text-zinc-500">Overflade</span>
                    <span className="font-medium">Rustfrit look</span>
                  </div>

                  <div className="flex justify-between mt-2 sm:mt-3 border-b border-zinc-300 pb-2 text-xs sm:text-sm">
                    <span className="text-zinc-500">Bredde mm</span>
                    <span className="font-medium">Cylindere</span>
                  </div>

                  <div className="flex justify-between mt-2 sm:mt-3 border-b border-zinc-300 pb-2 text-xs sm:text-sm">
                    <span className="text-zinc-500">Hojde mm</span>
                    <span className="font-medium">No</span>
                  </div>
                </div>

                {/* Right Section */}
                <div className="w-full lg:w-1/3 px-4 sm:px-5 lg:px-6 mt-4 lg:mt-0 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs sm:text-sm text-zinc-500">
                      Pris Ekskl. moms
                    </p>

                    <h2 className="text-xl sm:text-2xl mt-1 sm:mt-3 font-semibold leading-tight">
                      2.570,00 DKK{" "}
                      <span className="text-xs sm:text-sm text-zinc-500 font-normal">
                        /None
                      </span>
                    </h2>

                    <button className="bg-yellow-400 w-full text-sm sm:text-base font-semibold rounded p-2.5 sm:p-3 mt-3 sm:mt-4 hover:bg-yellow-500 active:bg-yellow-600 transition cursor-pointer">
                      Læg i kurv
                    </button>
                  </div>

                  {/* Stock status */}
                  <div className="space-y-2 text-xs sm:text-sm pb-2">
                    <div className="flex items-center gap-2">
                      <div className="bg-green-500 w-2 h-2 rounded-full flex-shrink-0" />
                      <p>Skib inden for 3 ugedage</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="bg-green-500 w-2 h-2 rounded-full flex-shrink-0" />
                      <p className="font-semibold">På lager 2 stk</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
