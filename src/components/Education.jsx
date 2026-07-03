import React from "react";
import educ from "../assets/raj3.jpeg";
import {
  Calendar,
  CheckCircle,
  GraduationCap,
} from "lucide-react";

function Education() {
  const educationData = [
    {
      id: 1,
      degree: "Bachelor of Technology (B.Tech)",
      institution:
        "Gandhi Institute for Technological Advancement (GITA), Bhubaneswar",
      duration: "2023 - 2027",
      details:
        "Currently pursuing my B.Tech in Computer Science with a specialization in Data Science.",
    },
    {
      id: 2,
      degree: "MERN Full Stack Development",
      institution: "EphorSys",
      duration: "2026 (2 Months)",
      details:
        "Completed a MERN Full Stack Development course.",
    },
  ];

  return (
    <section
      id="education"
      className="text-white py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Heading */}
        <div className="mb-16">
          <p className="text-cyan-400 text-sm uppercase tracking-widest mb-2 font-semibold">
            Learning Path
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold">
            Education.
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Image */}
          <div
            className="w-full lg:w-5/12 flex justify-center lg:justify-start"
            data-aos="fade-right"
          >
            <div className="relative">
              <div className="absolute h-full w-full -translate-x-4 translate-y-4 rounded-2xl border border-cyan-400"></div>

              <div className="relative z-10 overflow-hidden rounded-2xl border border-[#1f1641] bg-[#111a3e]">
                <img
                  src={educ}
                  alt="Education"
                  className="w-72 h-72 md:w-96 md:h-[480px] object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-cyan-400/20 blur-2xl"></div>
            </div>
          </div>

          {/* Right Cards */}
          <div
            className="w-full lg:w-7/12 space-y-6"
            data-aos="fade-left"
          >
            {educationData.map((edu) => (
              <div
                key={edu.id}
                className="group rounded-2xl border border-[#1f1641] bg-[#111a3e] p-6 transition-all duration-300 hover:border-cyan-400"
              >
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  {/* Left */}
                  <div className="flex gap-4 flex-1">
                    <div className="h-fit rounded-lg border border-cyan-400/30 bg-[#050816] p-3 group-hover:border-cyan-400 transition">
                      <GraduationCap
                        size={24}
                        className="text-cyan-400"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {edu.degree}
                      </h3>

                      <p className="mt-1 text-gray-400">
                        {edu.institution}
                      </p>

                      <p className="mt-4 text-gray-400 leading-7">
                        {edu.details}
                      </p>

                      <div className="mt-5 flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-400 font-semibold">
                        <CheckCircle size={14} />
                        Academic Excellence
                      </div>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="flex items-start">
                    <div className="flex items-center gap-2 rounded-full border border-gray-700 bg-[#050816] px-4 py-2 text-sm">
                      <Calendar
                        size={14}
                        className="text-cyan-400"
                      />
                      <span>{edu.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;