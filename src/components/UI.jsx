export const sections = ["intro", "titanium", "camera", "action-button"];
import { useEffect, useState } from "react";

export const UI = ({ section, onSectionChange }) => {
  const [isInit, setIsInit] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsInit(true);
    }, 2000);
  }, []);

  return (
    <main className="fixed inset-0 flex flex-col p-4 pointer-events-none">
      <div className="flex flex-1 items-center justify-between text-white">
        <button
          className="hover:opacity-50 transition-opacity duration-200 cursor-pointer pointer-events-auto"
          onClick={() =>
            onSectionChange(section === 0 ? sections.length - 1 : section - 1)
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6 "
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5"
            />
          </svg>
        </button>
        <div className="flex-1 relative h-full">
          {/* Intro Section */}
          <section
            className={`absolute inset-4 flex flex-col justify-center text-center transition-opacity duration-1000 ${
              sections[section] === "intro" && isInit ? "" : "opacity-0"
            }`}
          >
            <h1 className="text-3xl md:text-5xl font-bold text-stone-100 mb-2">
              Meet the iPhone 17 Pro Max
            </h1>
            <p className="text-sm md:text-base text-stone-300">
              The future of smartphones, reimagined. A fusion of breathtaking design, power, and features, all in stunning Sky Blue.
            </p>
          </section>
          {/* Titanium Section */}
          <section
            className={`absolute inset-4 flex flex-col justify-end text-center transition-opacity duration-1000 ${
              sections[section] === "titanium" ? "" : "opacity-0"
            }`}
          >
            <h1 className="text-2xl font-medium text-stone-100 mb-2">
              Aerospace‑grade Titanium Body
            </h1>
            <p className="text-sm md:text-base text-white">
              Experience unmatched strength and lightweight elegance. iPhone 17 Pro Max is crafted with solid titanium, making it our most durable and premium iPhone ever.
            </p>
          </section>
          {/* Camera Section */}
          <section
            className={`absolute inset-4 flex flex-col justify-end text-center transition-opacity duration-1000 ${
              sections[section] === "camera" ? "" : "opacity-0"
            }`}
          >
            <h1 className="text-2xl font-medium text-stone-100 mb-2">
              Pro‑Grade Camera System
            </h1>
            <p className="text-sm md:text-base text-white">
              Capture every moment in extraordinary detail with the new 48MP triple-lens camera, advanced Night mode, and cinematic 8K video recording for even more creativity.
            </p>
          </section>
          {/* Action Button Section */}
          <section
            className={`absolute inset-4 flex flex-col justify-end text-center transition-opacity duration-1000 ${
              sections[section] === "action-button" ? "" : "opacity-0"
            }`}
          >
            <h1 className="text-2xl font-medium text-stone-100 mb-2">
              All‑New Action Button
            </h1>
            <p className="text-sm md:text-base text-white">
              Instantly access your favorite features. The customizable Action Button puts powerful shortcuts at your fingertips, from launching the camera to silencing your phone.
            </p>
          </section>
        </div>
        <button
          className="hover:opacity-50 transition-opacity duration-200 cursor-pointer pointer-events-auto"
          onClick={() =>
            onSectionChange(section === sections.length - 1 ? 0 : section + 1)
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.25 4.5l7.5 7.5-7.5 7.5m-6-15l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
      <div className="flex justify-center items-center gap-2">
        {sections.map((sectionItem, idx) => (
          <div
            key={sectionItem}
            className={`rounded-full border border-stone-100 w-3 h-3 flex items-center justify-center hover:cursor-pointer hover:opacity-80 transition-opacity duration-200 pointer-events-auto ${
              section === idx ? "bg-stone-100" : ""
            }`}
            onClick={() => onSectionChange(idx)}
          ></div>
        ))}
      </div>
    </main>
  );
};
