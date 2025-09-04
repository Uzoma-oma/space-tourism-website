import { useState } from "react";

// ✅ Import background images
import bgMobile from "../assets/destination/background-destination-mobile.jpg";
import bgTablet from "../assets/destination/background-destination-tablet.jpg";
import bgDesktop from "../assets/destination/background-destination-desktop.jpg";

// ✅ Import planet images
import moonImg from "../assets/destination/image-moon.png";
import marsImg from "../assets/destination/image-mars.png";
import europaImg from "../assets/destination/image-europa.png";
import titanImg from "../assets/destination/image-titan.png";

const destinations = [
  {
    name: "Moon",
    image: moonImg,
    description:
      "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 km",
    travel: "3 days",
  },
  {
    name: "Mars",
    image: marsImg,
    description:
      "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
    distance: "225 mil. km",
    travel: "9 months",
  },
  {
    name: "Europa",
    image: europaImg,
    description:
      "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: "628 mil. km",
    travel: "3 years",
  },
  {
    name: "Titan",
    image: titanImg,
    description:
      "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of Saturn’s rings.",
    distance: "1.6 bil. km",
    travel: "7 years",
  },
];

export default function Destination() {
  const [activeIndex, setActiveIndex] = useState(0);
  const planet = destinations[activeIndex];

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center text-white px-6 md:px-16 lg:px-32 pt-24 md:pt-32 lg:pt-40"
      style={{
        backgroundImage: `url(${bgMobile})`,
      }}
    >
      {/* Responsive background images */}
      <style>
        {`
          @media (min-width: 768px) {
            .destination-bg {
              background-image: url(${bgTablet});
            }
          }
          @media (min-width: 1024px) {
            .destination-bg {
              background-image: url(${bgDesktop});
            }
          }
        `}
      </style>

      <div className="destination-bg absolute inset-0 -z-10 bg-cover bg-center"></div>

      {/* Title */}
      <h2 className="text-center lg:text-left uppercase tracking-widest text-lg md:text-2xl mb-8 lg:mb-12 mt-4 lg:-mt-8">
        <span className="opacity-25 mr-4">01</span> Pick your destination
      </h2>

      {/* Content */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-20">
        {/* ✅ Planet image (centered on mobile, shifted left + lowered on lg) */}
        <div className="flex justify-center lg:justify-start w-full lg:w-1/2 mt-0 lg:mt-12">
          <img
            src={planet.image}
            alt={planet.name}
            className="w-48 md:w-72 lg:w-[445px] h-auto"
          />
        </div>

        {/* ✅ Tabs + Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left mt-6 lg:mt-16">
          {/* Tabs */}
          <ul className="flex justify-center lg:justify-start gap-6 uppercase tracking-widest text-sm md:text-base mb-6 md:mb-8">
            {destinations.map((d, index) => (
              <li
                key={d.name}
                className={`cursor-pointer pb-2 ${
                  activeIndex === index
                    ? "border-b-2 border-white"
                    : "opacity-50 hover:opacity-100"
                }`}
                onClick={() => setActiveIndex(index)}
              >
                {d.name}
              </li>
            ))}
          </ul>

          {/* Planet name */}
          <h1 className="font-bellefair uppercase text-[56px] md:text-[80px] lg:text-[100px] mb-4">
            {planet.name}
          </h1>

          {/* Description */}
          <p className="text-sm md:text-lg leading-6 md:leading-8 opacity-80 mb-8 max-w-md mx-auto lg:mx-0">
            {planet.description}
          </p>

          <hr className="border-gray-700 mb-8" />

          {/* Stats */}
          <div className="flex flex-col md:flex-row justify-center lg:justify-start gap-8 uppercase tracking-widest text-sm md:text-base">
            <div>
              <p className="opacity-50 mb-2">Avg. Distance</p>
              <p className="font-bellefair text-xl md:text-2xl">
                {planet.distance}
              </p>
            </div>
            <div>
              <p className="opacity-50 mb-2">Est. Travel Time</p>
              <p className="font-bellefair text-xl md:text-2xl">
                {planet.travel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
