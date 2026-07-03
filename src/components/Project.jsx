import React from "react";

import proj1 from "../assets/frontend-foodweb.png";
import proj2 from "../assets/raj-portfolio.png";

const Project = () => {
  const projects = [
    {
      id: 1,
      image: proj1,
      title: "Food Ordering Website",
      desc: "A full-stack food ordering web application with authentication, admin dashboard, and online ordering.",
      tech: ["React", "Node.js", "Express.js", "MongoDB"],
      live: "https://food-frontend-9qa4.vercel.app/", // Replace with your live website
      github: "https://github.com/9934ratan273478-ops/food-frontend", // Replace with your GitHub repo
    },
    {
      id: 2,
      image: proj2,
      title: "Portfolio Website",
      desc: "A responsive personal portfolio showcasing my skills, projects, and certifications.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      live: "https://portfolio-g9wm.vercel.app/", // Replace with your portfolio link
      github: "https://github.com/9934ratan273478-ops/Portfolio", // Replace with your GitHub repo
    },
  ];

  return (
    <section className="py-16 bg-gray-900" id="projects">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Projects
          </h2>
          <div className="w-28 h-1 bg-blue-500 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Clickable Image */}
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover hover:opacity-90 transition duration-300 cursor-pointer"
                />
              </a>

              {/* Content */}
              <div className="p-5">
                {/* Clickable Title */}
                <h3 className="text-xl font-bold text-white mb-2">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-400 transition-colors"
                  >
                    {project.title}
                  </a>
                </h3>

                <p className="text-gray-400 text-sm leading-6">
                  {project.desc}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full hover:bg-blue-500 hover:text-white transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-6">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg font-medium transition"
                  >
                    GitHub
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

export default Project;