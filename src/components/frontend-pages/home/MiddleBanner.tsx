import Image from "next/image";

const MiddleBanner = ({
  src,
  heading,
  align = "left",
  variant = "dark",
  buttonText = "Shop Now",
  buttonHref ="#"
}: any) => {
const html = (heading || "").replace(
    /href=["']javascript:void\(0\);?["']/gi,
    `href="${buttonHref}"`,
  );
  return (
    <section className={`middlebanner ${variant}`}>
      {/* <img alt="" src={src} /> */}
      <Image
        src={src}
        alt=""
        width={1200}
        height={800}
        className="w-full h-auto"
      />

      <div className="middlecontent">
        <div className="container container-xxl px-3">
          <div className="flex flex-wrap -mx-3">
            <div
              className={`2xl:w-1/2 xl:w-1/2 lg:w-1/2 md:w-1/2 sm:w-1/2 w-2/3 px-3 ${
                align === "center"
                  ? "mx-auto text-center"
                  : align === "right"
                  ? "ml-auto text-left"
                  : "text-left"
              }`}
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: html,
                }}
              />

              {/* <a className="theme-btn" href={'/products'}>
                Shop Now
              </a> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MiddleBanner;