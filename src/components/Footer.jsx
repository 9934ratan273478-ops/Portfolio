import React from "react";

const Footer = () => {
  return (
    <footer className="mt-8 border-t border-t-[#33353F] text-white">
      <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between">
        <div className="text-3xl font-black">
          Raj Ratan<span className="text-cyan-400">.</span>
        </div>

        <p className="text-slate-400 text-sm mt-4 md:mt-0">
          © {new Date().getFullYear()} Raj Ratan. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;