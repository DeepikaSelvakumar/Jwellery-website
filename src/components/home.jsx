import React from "react";
import truck from "../assets/Frontpage/right.png";
import box from "../assets/Frontpage/left.png";
import logo from "../assets/Frontpage/download.svg";
import gold from "../assets/Frontpage/gold.png";
import all from "../assets/Frontpage/all.png";
import diamond from "../assets/Frontpage/diamond.png";
import earrings from "../assets/Frontpage/earrings.png";
import ring from "../assets/Frontpage/ring.png";
import dailywear from "../assets/Frontpage/dailywear.png";
import collection from "../assets/Frontpage/collection.png";
import wedding from "../assets/Frontpage/wedding.png";
import gift from "../assets/Frontpage/gift.png";
import more from "../assets/Frontpage/more.svg";

import ImageSwipe from "./imageswipe.jsx";

export default function HomePage() {
  const categories = [
    { name: "All Jewellery", image: all },
    { name: "Gold", image: gold },
    { name: "Diamond", image: diamond },
    { name: "Earrings", image: earrings },
    { name: "Rings", image: ring },
    { name: "Daily Wear", image: dailywear },
    { name: "Collections", image: collection },
    { name: "Wedding", image: wedding },
    { name: "Gifting", image: gift },
    { name: "More", image: more },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="flex bg-red-50 items-center justify-center space-x-5">
        <img src={box} alt="left-icon" className="h-10 w-10" />
        <h3 className="text-gray-800 font-semibold">
          Pre-Book for Dhanteras is Live Now!
        </h3>
        <img src={truck} alt="right-icon" className="h-10 w-10" />
      </div>

      {/* Logo and Search Section */}
      
      <div className="flex flex-cols-2 justify-evenly items-center content-center ">
        <img src={logo} alt="brand-logo" className="h-20 w-20" />

        <input
          type="search"
          placeholder="Search for Gold Jewellery, Diamond Jewellery and more..."
          className="w-[500px] p-2 border-2 border-gray-300 rounded-3xl text-center focus:outline-none"
        />
      </div>

      {/* Categories */}
      <div>
        <ul className="flex space-x-10 justify-center mt-3">
          {categories.map((cat) => (
            <li
              key={cat.name}
              className="group flex flex-col items-center cursor-pointer"
            >
              <div className="flex flex-row items-center space-x-2 transform transition-transform duration-300 group-hover:scale-110">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-8 w-8"
                />
                <span className="text-sm text-gray-700 group-hover:text-red-900 font-medium">
                  {cat.name}
                </span>
              </div>

              {/* Animated Underline */}
              <span
                className="block mt-1 h-[2px] bg-red-900 w-0 group-hover:w-full transition-all duration-500 ease-out"
              ></span>
            </li>
          ))}
        </ul>
      </div>

      {/* Image Swiper */}
      <div>
        <ImageSwipe />
      </div>
    </div>
  );
}
