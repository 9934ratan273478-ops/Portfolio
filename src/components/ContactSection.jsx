import React, { useState } from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from "react-icons/fa";

const ContactSection = () => {
    const [form, setForm] = useState({
        email: "",
        message: "",
    });

    const contactInfo = [
        {
            id: 1,
            icon: FaPhone,
            title: "Phone",
            value: "+91 9934273478",
            link: "tel:+919934273478",
        },
        {
            id: 2,
            icon: FaEnvelope,
            title: "Email",
            value: "9934ratan273478@gmail.com",
            link: "mailto:9934ratan273478@gmail.com",
        },
        {
            id: 3,
            icon: FaLinkedin,
            title: "LinkedIn",
            value: "linkedin.com/in/raj-ratan-3b4a43345",
            link: "https://www.linkedin.com/in/raj-ratan-3b4a43345/",
        },
        {
            id: 4,
            icon: FaGithub,
            title: "GitHub",
            value: "github.com/9934ratan273478-ops",
            link: "https://github.com/9934ratan273478-ops",
        },
    ];

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        alert("Message sent successfully!");

        setForm({
            email: "",
            message: "",
        });
    };

    return (
        <section className="py-20 bg-[#0f172a]" id="contact">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2">
                        Let's Connect.
                    </h2>

                    <div className="w-28 h-1 bg-cyan-500 mx-auto mt-2 rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    {/* Left Side */}
                    <div>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            I'm always interested in new opportunities, internships, and
                            exciting projects. Feel free to contact me through email, phone,
                            LinkedIn, or GitHub. I'll get back to you as soon as possible.
                        </p>

                        <div className="space-y-6">
                            {contactInfo.map((info) => {
                                const Icon = info.icon;

                                return (
                                    <div
                                        key={info.id}
                                        className="flex items-center gap-4 group"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition">
                                            <Icon
                                                size={20}
                                                className="text-cyan-400"
                                            />
                                        </div>

                                        <div>
                                            <h4 className="text-white font-semibold">
                                                {info.title}
                                            </h4>

                                            <a
                                                href={info.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 hover:text-cyan-400 transition"
                                            >
                                                {info.value}
                                            </a>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-5">
                                <label
                                    htmlFor="email"
                                    className="block text-white mb-2"
                                >
                                    Email
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>

                            <div className="mb-6">
                                <label
                                    htmlFor="message"
                                    className="block text-white mb-2"
                                >
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    value={form.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                                    placeholder="Write your message..."
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-semibold transition"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;