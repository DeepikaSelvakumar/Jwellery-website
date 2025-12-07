import React, { useState, useEffect } from "react";

// Import images
import img1 from "../assets/corousel/corousel1.webp";
import img2 from "../assets/corousel/corousel2.webp";
import img3 from "../assets/corousel/corousel3.webp";
import img4 from "../assets/corousel/corousel4.webp";
import img5 from "../assets/corousel/corousel5.webp";
import img6 from "../assets/corousel/corousel6.webp";
import img7 from "../assets/corousel/corousel7.webp";

const images = [img1, img2, img3, img4, img5, img6, img7];

export default function ImageSwipe() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = images.length;

  // Auto slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      goNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const getImagePosition = (index) => {
    if (index === currentIndex) return "center";
    if (index === (currentIndex - 1 + total) % total) return "left";
    if (index === (currentIndex + 1) % total) return "right";
    return "hidden";
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-center mt-6">
      {/* Main Slider */}
      <div className="relative w-[80%] h-[500px] overflow-hidden flex items-center justify-center">
        {images.map((img, index) => {
          const position = getImagePosition(index);
          return (
            <img
              key={index}
              src={img}
              alt={`Slide ${index}`}
              className={`absolute h-[500px] w-[70%] object-cover rounded-xl shadow-md transition-all duration-700 ease-in-out
                ${
                  position === "center"
                    ? "translate-x-0 opacity-100 z-20"
                    : position === "left"
                    ? "-translate-x-[55%] opacity-70 z-10"
                    : position === "right"
                    ? "translate-x-[55%] opacity-70 z-10"
                    : "opacity-0 z-0"
                }`}
            />
          );
        })}

        {/* Navigation Buttons */}
        <button
          onClick={goPrev}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/70 hover:bg-white text-3xl rounded-full p-3 shadow-lg z-30"
        >
          &#10094;
        </button>
        <button
          onClick={goNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/70 hover:bg-white text-3xl rounded-full p-3 shadow-lg z-30"
        >
          &#10095;
        </button>
      </div>

      {/* Dots (moved below the overflow area) */}
      <div className="flex justify-center mt-5 space-x-3">
        {images.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-3 w-3 rounded-full cursor-pointer transition-all duration-300 ${
              index === currentIndex ? "bg-red-600 scale-110" : "bg-gray-300"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
}
