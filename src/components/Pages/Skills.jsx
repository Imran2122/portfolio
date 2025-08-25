import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaReact } from "react-icons/fa";
import { SiMongodb, SiRedux, SiExpress } from "react-icons/si";

const skills = [
  { name: "HTML5", icon: <FaHtml5 className="text-orange-600" />, level: "Advanced" },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-600" />, level: "Advanced" },
  { name: "JavaScript", icon: <FaJs className="text-yellow-500" />, level: "Advanced" },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600" />, level: "Intermediate" },
  { name: "Express.js", icon: <SiExpress className="text-gray-700 dark:text-white" />, level: "Intermediate" },
  { name: "React.js", icon: <FaReact className="text-blue-500" />, level: "Advanced" },
  { name: "Redux", icon: <SiRedux className="text-purple-600" />, level: "Intermediate" },
  { name: "MongoDB", icon: <SiMongodb className="text-green-700" />, level: "Intermediate" },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-gray-50 dark:bg-gray-900 py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          My Skills
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Technologies I use to build modern, scalable, and user-friendly web applications.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="text-5xl">{skill.icon}</div>
            <h3 className="mt-4 text-lg font-semibold text-gray-800 dark:text-white">
              {skill.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {skill.level}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
