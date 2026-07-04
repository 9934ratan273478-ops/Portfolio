import React from "react";
import about from "../assets/raj4.png";

const Aboutsection = () => {
  return (
    <section className="text-white mt-16 relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 md:grid md:grid-cols-2 gap-12 items-center py-16 xl:px-16 relative z-10">
        {/* Left Side */}
        <div data-aos="fade-right">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            More <span className="text-primary">About</span> Me
          </h2>

          <p className="text-gray-400 text-base lg:text-lg leading-relaxed">
            Hi, I'm Raj Ratan, a fourth-year B.Tech student specializing in
            Computer Science (Data Science) with a strong interest in software
            development and web technologies. I have learned Core Java and built
            two full-stack MERN (MongoDB, Express.js, React.js, and Node.js)
            projects, which helped me gain practical experience in frontend and
            backend development, REST APIs, database management, and responsive
            user interfaces.
            <br />
            <br />
            I enjoy solving programming problems, learning new technologies, and
            building real-world applications. I am a quick learner,
            hardworking, and always eager to improve my technical and
            problem-solving skills. I am looking for an opportunity where I can
            contribute to a team while continuing to grow as a software
            developer.
          </p>
        </div>

        {/* Right Side */}
        <div
          className="mt-16 md:mt-0 flex justify-center lg:justify-end relative"
          data-aos="fade-left"
        >
          <div className="relative w-64 h-64 md:w-96 md:h-[480px]">
            <div className="absolute inset-0 z-0 rounded-full shadow-lg border border-primary translate-x-4 translate-y-4"></div>

            <div className="relative z-10 w-full h-full bg-[#111a3e] rounded-full overflow-hidden border border-[#1f1641]">
              <img
                src={about}
                alt="About"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutsection;