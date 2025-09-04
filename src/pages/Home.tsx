import mobileBg from "../assets/home/background-home-mobile.jpg";
import tabletBg from "../assets/home/background-home-tablet.jpg";
import desktopBg from "../assets/home/background-home-desktop.jpg";

export default function Home() {
  return (
    <div
      className="
        relative h-screen w-full bg-cover bg-center flex flex-col justify-center items-start px-6 md:px-16 lg:px-24
      "
    >
      {/* Background layers */}
      <picture>
        {/* Desktop */}
        <source media="(min-width:1024px)" srcSet={desktopBg} />
        {/* Tablet */}
        <source media="(min-width:768px)" srcSet={tabletBg} />
        {/* Mobile fallback */}
        <img
          src={mobileBg}
          alt="Space background"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
      </picture>

      {/* Content */}
      <div className="max-w-md text-center md:text-left text-white mt-20 md:mt-32 lg:mt-40">
        <p className="text-base md:text-xl tracking-widest uppercase font-barlow-condensed">
          So, you want to travel to
        </p>
        <h1 className="text-[80px] md:text-[120px] lg:text-[150px] font-bellefair uppercase">
          Space
        </h1>
        <p className="text-sm md:text-lg leading-6 md:leading-7 opacity-80 font-barlow">
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </div>

      {/* Explore button */}
      <div className="absolute bottom-20 md:bottom-24 lg:bottom-28 right-1/2 md:right-24 lg:right-32 translate-x-1/2 md:translate-x-0">
        <button
          className="
            w-36 h-36 md:w-44 md:h-44 lg:w-56 lg:h-56 
            bg-white text-black rounded-full flex items-center justify-center 
            text-2xl md:text-3xl font-bellefair uppercase 
            hover:shadow-[0_0_0_50px_rgba(255,255,255,0.2)] transition
          "
        >
          Explore
        </button>
      </div>
    </div>
  );
}
