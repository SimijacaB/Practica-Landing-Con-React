import React, { useState } from "react";
import Logo from "../../assets/Logo.png";

const navbarlinks = [
  { id: 1, name: "Home", link: "/" },
  { id: 2, name: "About", link: "#" },
  { id: 3, name: "Services", link: "#" },
  { id: 4, name: "Contact", link: "#" },
];

const navbarRedes = [
  {
    id: 1,
    name: "Facebook",
    link: "https://www.facebook.com/",
    icon: "bi bi-facebook",
  },
  {
    id: 2,
    name: "Twitter",
    link: "https://www.twitter.com/",
    icon: "bi bi-twitter",
  },
  {
    id: 3,
    name: "Instagram",
    link: "https://www.instagram.com/",
    icon: "bi bi-instagram",
  },
  {
    id: 4,
    name: "LinkedIn",
    link: "https://www.linkedin.com/",
    icon: "bi bi-linkedin",
  },
];
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-purple-900/30 fixed w-full z-50 top-0 left-0 backdrop-blur-md">
      <div className="flex justify-between items-center sm:px-12 sm:py-6 px-4">
        {/* Logo Navbar */}
        <div>
          <img src={Logo} alt="Logo del sitio" className="w-[100px]" />
        </div>

        {/* Boton abrir/cerrar */}
        <button className="md:hidden text-white " onClick={toggleMenu}>
          {isOpen ? (
            <i className="bi bi-x sm:text-2xl text-lg"></i>
          ) : (
            <i className="bi bi-list sm:text-2xl text-lg"></i>
          )}
        </button>

        {/* Menu Navbar */}
        <div className="hidden md:block">
          <ul className="flex sm:space-x-8 space-x-4">
            {navbarlinks.map((item) => (
              <li key={item.id}>
                <a
                  className="text-white sm:text-lg text-sm hover:text-gray-200 transition-transform hover:scale-110 transform inline-block duration-300"
                  href={item.link}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Redes Sociales Navbar */}
        <div className="hidden md:block">
          <ul className="flex space-x-4">
            {navbarRedes.map((item) => (
              <li key={item.id}>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-transform hover:scale-125 transform duration-300"
                  href={item.link}
                >
                  <i
                    className={`${item.icon} sm:text-2xl text-lg text-white hover:text-gray-200 transition-all  duration-300`}
                  ></i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Menu Responsive */}
        <div className={`md:hidden absolute w-full bg-purple-950 transition-all duration-300   ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
          <ul className="flex flex-col pxy-4 py-2">
            {navbarlinks.map((item) => (
              <li key={item.id} className="py-2 text-center">
                <a
                  className="text-white hover:text-gray-200 "
                  href={item.link} 
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <ul className="flex space-x-4 px-4 py-2 border-t border-gray-700 justify-center">
            {navbarRedes.map((item) => (
              <li key={item.id}>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className=""
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                >
                  <i
                    className={`${item.icon} text-lg text-white hover:text-gray-200 `}
                  ></i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      
    </nav>
  );
};

export default Navbar;
