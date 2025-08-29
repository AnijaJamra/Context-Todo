import React from "react";
import ReactLogo from '../assets/react.svg'

const Navbar = () => {
  return (
    <nav className="bg-pink-700 md:bg-pink-800 flex gap-4 py-4 text-2xl px-8 md:px-16">
      <img  src={ReactLogo} alt="ReactLogo" />
      <h1 className="font-extrabold text-white uppercase">Context Todo</h1>
      
    </nav>
  );
};

export default Navbar;
