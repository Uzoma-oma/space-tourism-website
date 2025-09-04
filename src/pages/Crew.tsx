import { useState } from "react";

// Backgrounds
import bgMobile from "../assets/crew/background-crew-mobile.jpg";
import bgTablet from "../assets/crew/background-crew-tablet.jpg";
import bgDesktop from "../assets/crew/background-crew-desktop.jpg";

// Crew images
import douglas from "../assets/crew/image-douglas-hurley.png";
import mark from "../assets/crew/image-mark-shuttleworth.png";
import victor from "../assets/crew/image-victor-glover.png";
import anousheh from "../assets/crew/image-anousheh-ansari.png";

export default function Crew() {
  const crew = [
    {
      role: "Commander",
      name: "Douglas Hurley",
      bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
      image: douglas,
    },
    {
      role: "Mission Specialist",
      name: "Mark Shuttleworth",
      bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Ubuntu operating system. He became the first South African to travel to space as a space tourist.",
      image: mark,
    },
    {
      role: "Pilot",
      name: "Victor Glover",
      bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy, where he pilots F/A-18s and was a test pilot. He was a crew member of Expedition 64, and served as a station systems flight engineer.",
      image: victor,
    },
    {
      role: "Flight Engineer",
      name: "Anousheh Ansari",
      bio: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. She was the fourth self-funded space tourist, and the first self-funded woman to fly to the ISS,and the first Iranian in space.",
      image: anousheh,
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
            .crew-bg {
              background-image: url(${bgTablet});
            }
          }
          @media (min-width: 1024px) {
            .crew-bg {
              background-image: url(${bgDesktop});
            }
          }
        `}
      </style>

      <div className="crew-bg min-h-screen bg-cover bg-center flex flex-col">
        {/* Header Title */}
        <h2 className="uppercase text-center md:text-left tracking-widest text-lg md:text-2xl mt-28 md:mt-32 md:ml-24">
          <span className="opacity-25">02</span> Meet your crew
        </h2>

        {/* Crew Content */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between flex-1 px-6 md:px-16 lg:px-32">
          {/* Left Side: Text + Dots */}
          <div className="text-center lg:text-left max-w-xl flex flex-col justify-center">
            <p className="uppercase text-xl md:text-2xl opacity-50">
              {crew[index].role}
            </p>
            <h1 className="uppercase font-bellefair text-3xl md:text-5xl lg:text-6xl my-4">
              {crew[index].name}
            </h1>
            <p className="text-sm md:text-lg leading-relaxed opacity-80 mb-16">
              {crew[index].bio}
            </p>

            {/* Navigation Dots */}
            <div className="flex justify-center lg:justify-start space-x-4 mt-14 lg:mt-20">
              {crew.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition ${
                    index === i ? "bg-white" : "bg-gray-500 opacity-50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Side: Crew Image */}
          <div className="flex justify-center lg:justify-end flex-1">
            <img
              src={crew[index].image}
              alt={crew[index].name}
              className="max-h-[400px] md:max-h-[500px] lg:max-h-[650px] object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
