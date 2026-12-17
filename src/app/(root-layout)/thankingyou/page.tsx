import Link from "next/link";

const page = () => {
  return (
    <section className="cartcontainer !pt-8 md:!pt-12">
      <div className="container px-3">
        <div className="flex flex-wrap justify-center -mx-3 xl:-mx-6 2xl:-mx-10">
          <div className="2xl:w-7/12 xl:w-7/12 lg:w-10/12 md:w-11/12 sm:w-full w-full px-3 xl:px-6 2xl:px-10 mb-4 mb-lg-0">
            <div className="w-full rounded-2xl p-1 md:p-8 text-center">
              <div className="flex flex-col items-center text-center">
                <div className="mx-auto flex items-center justify-center w-16 h-16 md:w-24 md:h-24 rounded-full text-green-600">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"  stroke-linecap="round"  stroke-linejoin="round">
                    <g>
                      <path d="M3.2 24H.7" />
                      <path d="M47.3 24h-2.5" />
                      <path d="M24 3.2V.8" />
                      <path d="M24 47.3v-2.5" />
                      <path d="M9.3 9.3 7.6 7.6" />
                      <path d="M40.4 40.4 38.7 38.7" />
                      <path d="M38.7 9.3 40.4 7.6" />
                      <path d="M7.6 40.4 9.3 38.7" />
                      <path d="M4.8 32 2.5 32.9" />
                      <path d="M45.5 15.1 43.2 16" />
                      <path d="M16 4.8 15.1 2.5" />
                      <path d="M32.9 45.5 32 43.2" />
                      <path d="M4.8 16 2.5 15.1" />
                      <path d="M45.5 32.9 43.2 32" />
                      <path d="M32 4.8 32.9 2.5" />
                      <path d="M15.1 45.5 16 43.2" />
                      <path d="M16.9 17.2h-4.3c-1 0-1.8.8-1.8 1.9v15.1c0 1 .8 1.9 1.8 1.9h4.3c1 0 1.8-.8 1.8-1.9v-15.1c0-1.1-.8-1.9-1.8-1.9z" />
                      <path d="M24.1 20h11.1c.9 0 1.8.6 1.9 1.6.2 1.2-.7 2.2-1.8 2.2h-1c1.1 0 2 1 1.8 2.2-.1.9-1 1.6-1.9 1.6h-.9c1.1 0 2 1 1.8 2.2-.1.9-1 1.6-1.9 1.6h-.9c1.1 0 2 1 1.8 2.2-.1.9-1 1.6-1.9 1.6h-8.4c-1.8 0-3.5-.4-5.1-1.1" />
                      <path d="M26.2 20 27.9 13.8c.4-1.6-.5-3.3-2.1-3.7l-.9-.1c-.9 4-3 7.3-6.1 10.1" />
                      <path d="M34.3 23.8h-1.6" />
                      <path d="M33.3 27.6h-1.6" />
                      <path d="M32.3 31.3h-1.5" />
                    </g>
                  </svg>
                </div>
                <h1 className="mt-4 md:mt-6 text-xl md:text-4xl 2xl:text-5xl font-bold text-green-600">
                  Thank You!
                </h1>
                <p className="mt-2 md:mt-4 text-sm md:text-base text-gray-500 mb-4">
                  Your request has been received successfully. Our team is reviewing your submission and will contact you shortly.
                </p>
                <div className="flex justify-center gap-4 w-full">
                  <Link
                    href="/"
                    className="theme-btn"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default page;
