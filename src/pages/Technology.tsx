import { useState } from "react";

// Backgrounds
import bgMobile from "../assets/technology/background-technology-mobile.jpg";
import bgTablet from "../assets/technology/background-technology-tablet.jpg";
import bgDesktop from "../assets/technology/background-technology-desktop.jpg";

// Technology images
import launchVehiclePortrait from "../assets/technology/image-launch-vehicle-portrait.jpg";
import launchVehicleLandscape from "../assets/technology/image-launch-vehicle-landscape.jpg";
import spaceportPortrait from "../assets/technology/image-spaceport-portrait.jpg";
import spaceportLandscape from "../assets/technology/image-spaceport-landscape.jpg";
import spaceCapsulePortrait from "../assets/technology/image-space-capsule-portrait.jpg";
import spaceCapsuleLandscape from "../assets/technology/image-space-capsule-landscape.jpg";

export default function Technology() {
  const tech = [
    {
      name: "Launch vehicle",
      description:
        "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
      portrait: launchVehiclePortrait,
      landscape: launchVehicleLandscape,
    },
    {
      name: "Spaceport",
      description:
        "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.",
      portrait: spaceportPortrait,
      landscape: spaceportLandscape,
    },
    {
      name: "Space capsule",
      description:
        "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
      portrait: spaceCapsulePortrait,
      landscape: spaceCapsuleLandscape,
    },
  ];

  const [index, setIndex] = useState(0);

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col text-white"
      style={{
        backgroundImage: `url(${bgMobile})`,
      }}
    >
      {/* Responsive Backgrounds */}
      <style>
        {`
          @media (min-width: 768px) {
            .tech-bg {
              background-image: url(${bgTablet});
            }
          }
          @media (min-width: 1024px) {
            .tech-bg {
              background-image: url(${bgDesktop});
            }
          }
        `}
      </style>

      <div className="tech-bg min-h-screen bg-cover bg-center flex flex-col">
        {/* Header Title */}
        <h2 className="uppercase text-center md:text-left tracking-widest text-lg md:text-2xl mt-28 md:mt-32 md:ml-24">
          <span className="opacity-25">03</span> Space launch 101
        </h2>

        {/* Technology Content */}
        <div className="flex flex-col-reverse lg:flex-row items-center flex-1 px-6 md:px-16 lg:px-32">
          {/* Left: Navigation + Text */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-16 max-w-4xl">
            {/* Number Navigation */}
            <div className="flex lg:flex-col justify-center items-center gap-4 lg:gap-6">
              {tech.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-10 h-10 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full border border-white flex items-center justify-center text-lg md:text-2xl lg:text-3xl font-bellefair transition ${
                    index === i
                      ? "bg-white text-black"
                      : "bg-transparent text-white hover:bg-white hover:text-black"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            {/* Text Section */}
            <div className="text-center lg:text-left max-w-xl">
              <p className="uppercase text-sm md:text-base tracking-widest opacity-70">
                The terminology…
              </p>
              <h1 className="uppercase font-bellefair text-2xl md:text-4xl lg:text-5xl my-4">
                {tech[index].name}
              </h1>
              <p className="text-sm md:text-lg leading-relaxed opacity-80">
                {tech[index].description}
              </p>
            </div>
          </div>

          {/* Right: Image (flush right, bigger) */}
          <div className="w-full lg:flex-1 flex justify-center lg:justify-end lg:items-center lg:ml-auto lg:pr-0 -mx-6 md:-mx-16 lg:mx-0">
            <picture>
              {/* Portrait on desktop */}
              <source media="(min-width:1024px)" srcSet={tech[index].portrait} />
              {/* Landscape for mobile/tablet */}
              <img
                src={tech[index].landscape}
                alt={tech[index].name}
                className="
                  w-full md:w-full lg:w-auto
                  object-cover lg:object-contain
                  max-h-[350px] md:max-h-[500px] lg:max-h-[800px]
                  lg:max-w-[950px] xl:max-w-[1100px] 2xl:max-w-[1250px]
                "
              />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
}
