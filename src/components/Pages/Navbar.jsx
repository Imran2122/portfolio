import React, { useState } from "react";
import { Menu, X } from "lucide-react"; 


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md mx-auto">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 ">
        <div className="flex h-16 items-center justify-between ">
          {/* Logo */}
          <a
            className="block text-2xl font-bold text-teal-600 dark:text-teal-400 tracking-wide hover:text-teal-500 transition duration-300"
            href="#"
          >
            Imran
            <span className="text-gray-800 dark:text-white"> Hossain</span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm">
              <li>
                <a className="nav-link" href="#home">
                  Home
                </a>
              </li>

              <li>
                <a className="nav-link" href="#skills">
                  Skill
                </a>
              </li>

              <li>
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
              <li>
                <a className="nav-link" href="#projects">
                 Projects
                </a>
              </li>

            </ul>
          </nav>

          {/* Hire Me Button (desktop) */}
          <div className="hidden md:block">
            <a
              className="rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-teal-500"
              href="#contact"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              className="text-gray-700 dark:text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-md">
          <ul className="flex flex-col gap-4 p-4 text-sm">
            <li>
              <a className="nav-link" href="#home">
                Home
              </a>
            </li>
            <li>
              <a className="nav-link" href="#about">
                About
              </a>
            </li>
            <li>
              <a className="nav-link" href="#skills">
                Skills / Services
              </a>
            </li>
            <li>
              <a className="nav-link" href="#projects">
                Projects
              </a>
            </li>
            <li>
              <a className="nav-link" href="#contact">
                Contact
              </a>
            </li>
            <li>
              <a
                className="block w-full text-center rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-teal-500"
                href="#contact"
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;

// helper class for links
