import React from 'react'

import {
    Award,
    Calendar,
    ShieldCheck,
    ExternalLink,
} from "lucide-react";

const Certificates = () => {
    const certifications = [
        {
            id: 1,
            title: "MERN Full Stack Development",
            issuer: "EphorSys",
            date: "2026",
            link: "https://drive.google.com/file/d/1F8qjsDCIgcz8sda9x1blm6puGXWAbATo/view?usp=sharing", // Add your certificate URL here
            desc: "Completed a 2-month MERN Full Stack Development course covering MongoDB, Express.js, React.js, Node.js, REST APIs, authentication, and CRUD operations. Built two full-stack web applications.",
        },
        {
            id: 2,
            title: "ChatGPT & AI Tools Workshop",
            issuer: "be10X",
            date: "2024",
            link: "https://drive.google.com/file/d/1khyl8E3HZaHFUFW1lB1zKY6bjCL1uAXR/view?usp=sharing",
            desc: "Successfully completed the ChatGPT & AI Tools Workshop conducted by be10X and learned practical AI tools for productivity and development.",
        },

        {
            id: 3,
            title: "Introduction to Machine Learning: Art of the Possible",
            issuer: "AWS Training & Certification",
            date: "2026",
            link: "https://drive.google.com/file/d/1t2Daxx4s_DBy0fWjJbwOnvacKb0XoiRa/view?usp=sharing",
            desc: "Completed the AWS course 'Introduction to Machine Learning: Art of the Possible' and gained foundational knowledge of Machine Learning concepts.",
        },

        {
            id: 4,
            title: "Use Generative AI for Software Development",
            issuer: "IBM SkillsBuild",
            date: "2024",
            link: "https://drive.google.com/file/d/1yD6ittnRIQoi3LhW4JA6PMuEJNLUjvyG/view?usp=sharing",
            desc: "Completed IBM SkillsBuild course on using Generative AI for Software Development and explored AI-powered software development techniques.",
        },
    ];
    return (
        <section className="text-white py-20" id="certificates">
            <div className="max-w-7xl mx-auto px-6 lg:px-16">
                <div className="mb-16">
                    <p className="text-primary text-sm uppercase tracking-widest mb-2 font-semibold">
                        Achievements
                    </p>

                    <h2 className="text-4xl md:text-5xl font-extrabold text-white">
                        Certifications.
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certifications.map((cert) => (
                        <div
                            key={cert.id}
                            data-aos="zoom-in"
                            className="group relative bg-[#111a3e] border border-[#1f1641] p-6 rounded-2xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_-5px_rgba(6,162,194,0.2)]"
                        >
                            <div className="absolute -top-4 -right-4 bg-primary p-3 rounded-xl shadow-lg transform group-hover:rotate-12 transition-transform">
                                <Award className="text-white" size={24} />
                            </div>

                            <div className="flex items-center gap-4 mb-4 text-xs text-gray-400">
                                <span className="flex items-center gap-1">
                                    <ShieldCheck
                                        size={14}
                                        className="text-primary"
                                    />
                                    {cert.issuer}
                                </span>

                                <span className="flex items-center gap-1">
                                    <Calendar size={14} />
                                    {cert.date}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                                {cert.title}
                            </h3>

                            <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                                {cert.desc}
                            </p>
                            <a
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
                            >
                                View Certificate
                                <ExternalLink size={14} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>

    )
}

export default Certificates