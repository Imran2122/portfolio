import React from "react";

const ProjectPage = () => {
  const projects = [
    {
      id: 1,
      title: "Donate-System",
      description:
    "A full-stack app with authentication, book tracking, and CRUD operations.",
      image: "https://via.placeholder.com/400x250",
    
      github: "https://github.com/Imran2122/donate-system",
      live: "https://your-live-link.com",
    },
    {
      id: 2,
      title: "World Cup",
      description:
        "React + Tailwind coffee shop website with category filtering.",
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com/Imran2122/World-cupA2",
      live: "https://your-live-link.com",
    },
    {
      id: 3,
      title: "Simple-Coffee-Client",
      description: "A personal portfolio showcasing projects and skills.",
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com/Imran2122/simple-coffee-client",
      live: "https://your-live-link.com",
    },
    {
      id: 3,
      title: "Hockeys-Website",
      description: "A personal portfolio showcasing projects and skills.",
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com/Imran2122/hockeys-webside",
      live: "https://your-live-link.com",
    },
    {
      id: 4,
      title: "visa-navigator",
      description: "A personal portfolio showcasing projects and skills.",
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com/Imran2122/visa-navigator-client",
      live: "https://your-live-link.com",
    },
    {
      id: 5,
      title: "visa-navigator",
      description: "A personal portfolio showcasing projects and skills.",
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com/Imran2122/bu-quiz-app",
      live: "https://your-live-link.com",
    },
  ];
  return (
    <section id="projects" className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12 px-6 ">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          My Projects
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm">
                  {project.description}
                </p>

                <div className="flex justify-between items-center mt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectPage;
