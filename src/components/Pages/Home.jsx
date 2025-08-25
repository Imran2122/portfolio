import React from "react";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  return (
    <section
      id="home"
      className="bg-gray-50 dark:bg-gray-900 h-screen flex items-center max-h-[460px]"
    >
      <div className="max-w-screen-xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center justify-between">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Hi, I'm{" "}
            <span className="text-teal-600">
              <Typewriter
                words={["Imran Hossain", "Web Developer", "Freelancer"]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </h1>

          <p className="text-gray-600 dark:text-gray-300 text-lg">
            I build modern, responsive, and user-friendly web applications using Html,css,javascript,Express JS, MongoDB
            React, Node.js, and Tailwind CSS .
          </p>

          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="px-6 py-3 bg-teal-600 text-white rounded-md shadow hover:bg-teal-500 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-teal-600 text-teal-600 dark:text-white rounded-md hover:bg-teal-600 hover:text-white transition"
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center mb-6 md:mb-0">
          <img
            src="/src/assets/480497775_2489645414700821_772748454370917713_n.jpg"
            alt="Imran Hossain"
            className="w-64 h-64 rounded-full shadow-lg border-4 border-teal-600 object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
