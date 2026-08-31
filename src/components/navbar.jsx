import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-5 md:py-6">
        {/* Top section */}
        <div className="flex items-center justify-between">
          {/* Logo */}
          <h1 className="font-bold text-[18px]">GYM LOGO</h1>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-7 font-semibold text-[18px]">
            <li className="hover:text-sky-400 cursor-pointer">
              {" "}
              <a href="/">Home</a>{" "}
            </li>

            <li className="hover:text-sky-400 cursor-pointer">
              {" "}
              <a href="About"> About</a>
            </li>

            <li className="hover:text-sky-400 cursor-pointer">
              {" "}
              <a href="Team">Team</a>{" "}
            </li>

            <li className="hover:text-sky-400 cursor-pointer">
              {" "}
              <a href="Contact">Contact</a>{" "}
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div
            className=" absolute
          py-4
            left-0
            w-full
            bg-white
            shadow-lg
            z-50
            md:hidden "
          >
            <div className="flex flex-col items-center gap-5">
              <a
                href="#home"
                onClick={() => setIsOpen(false)}
                className="hover:text-yellow-500"
              >
                Home
              </a>

              <a
                href="#about"
                onClick={() => setIsOpen(false)}
                className="hover:text-yellow-500"
              >
                About
              </a>

              <a
                href="#team"
                onClick={() => setIsOpen(false)}
                className="hover:text-yellow-500"
              >
                Team
              </a>

              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="hover:text-yellow-500"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
