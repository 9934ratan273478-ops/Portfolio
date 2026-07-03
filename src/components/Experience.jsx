import React from "react";
import {
  Briefcase,
  Building,
  Calendar,
  Layout,
  FileCode,
  Database,
  Server,
  Braces,
  Code2,
  GitBranch,
} from "lucide-react";

const Experience = () => {
  // Skills Data
  const skills = [
    {
      id: 1,
      name: "HTML & CSS",
      width: "95%",
      icon: Layout,
    },
    {
      id: 2,
      name: "JavaScript",
      width: "90%",
      icon: FileCode,
    },
    {
      id: 3,
      name: "React.js",
      width: "90%",
      icon: Code2,
    },
    {
      id: 4,
      name: "Node.js",
      width: "85%",
      icon: Server,
    },
    {
      id: 5,
      name: "Express.js",
      width: "85%",
      icon: Braces,
    },
    {
      id: 6,
      name: "MongoDB",
      width: "80%",
      icon: Database,
    },
    {
      id: 7,
      name: "Core Java",
      width: "85%",
      icon: FileCode,
    },
    {
      id: 8,
      name: "Git & GitHub",
      width: "80%",
      icon: GitBranch,
    },
  ];

  // Experience Data
  const Experiences = [
    {
      id: 1,
      role: "MERN Full Stack Developer",
      company: "EphorSys",
      date: "2026 (2 Months)",
    },
    {
      id: 2,
      role: "B.Tech Student",
      company: "Gandhi Institute for Technological Advancement (GITA)",
      date: "2023 - Present",
    },
  ];

  return (
    <section
      className="text-white py-20 relative overflow-hidden"
      id="skills"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Skills */}
          <div data-aos="fade-right">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-12">
              Technical <span className="text-primary">Skills</span>
            </h2>

            <div className="space-y-8">
              {skills.map((skill) => {
                const SkillIcon = skill.icon;

                return (
                  <div key={skill.id} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#111a3e] rounded-lg group-hover:bg-primary transition-colors duration-300">
                          <SkillIcon
                            size={20}
                            className="text-primary group-hover:text-white"
                          />
                        </div>

                        <span className="font-medium tracking-wide">
                          {skill.name}
                        </span>
                      </div>

                      <span className="text-primary font-bold">
                        {skill.width}
                      </span>
                    </div>

                    <div className="h-2 w-full bg-[#131d30] rounded-full p-0.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                        style={{ width: skill.width }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Experience */}
          <div data-aos="fade-left">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-12">
              Work <span className="text-primary">Experience</span>
            </h2>

            <div className="space-y-6">
              {Experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="group relative p-6 rounded-2xl bg-[#111a3e] border border-[#1f1641] hover:border-primary transition-all duration-300"
                >
                  <div className="flex gap-5">
                    <div className="shrink-0 mt-1">
                      <div className="p-3 bg-[#050816] rounded-xl border border-gray-800 group-hover:border-primary transition-colors">
                        <Briefcase
                          className="text-primary"
                          size={24}
                        />
                      </div>
                    </div>

                    <div className="grow">
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                        {exp.role}
                      </h3>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-sm text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <Building
                            size={14}
                            className="text-primary"
                          />
                          {exp.company}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <Calendar
                            size={14}
                            className="text-primary"
                          />
                          {exp.date}
                        </span>
                      </div>

                      <p className="text-gray-400 mt-4">
                        Built full-stack web applications using React,
                        Node.js, Express.js, and MongoDB. Worked on REST
                        APIs, authentication, CRUD operations, responsive
                        UI, and deployment.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;