
import React, { useState } from "react";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";

const NavbarMenu = [
  { id: 1, title: "Home", path: "#Home" },
  { id: 2, title: "Courses", path: "#Courses" },
  { id: 3, title: "About Us", path: "#About" },
  { id: 4, title: "Our Team", path: "#Team" },
  { id: 5, title: "Contact Us", path: "#Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#101c35] text-white shadow-lg shadow-black/20 z-50 border-b border-white/10">

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 py-4 flex justify-between items-center"
      >

        {/* Logo */}
        <div>
          <a
            href="#Home"
            onClick={() => setOpen(false)}
            className="font-bold text-xl md:text-2xl tracking-wide"
          >
            Systel <span className="text-blue-400">Computer Centre</span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:block">
          <ul className="flex items-center gap-3 xl:gap-6">
            {NavbarMenu.map((menu) => (
              <li key={menu.id}>
                <a
                  href={menu.path}
                  className="inline-block py-2 px-3 text-gray-200
                  hover:text-blue-400 relative group font-medium
                  transition-colors duration-300"
                >
                  {menu.title}

                  <span className="absolute bottom-0 left-1/2
                  -translate-x-1/2 w-0 h-[2px] bg-blue-400
                  group-hover:w-3/4 transition-all duration-300 rounded-full">
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-3xl text-white hover:text-blue-400 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {open ? <IoMdClose /> : <IoMdMenu />}
        </button>

      </motion.div>

      {/* Mobile Dropdown */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-[#172b4d] border-t border-white/10"
        >
          <ul className="container mx-auto px-4 py-3 flex flex-col">
            {NavbarMenu.map((menu) => (
              <li key={menu.id} className="border-b border-white/10 last:border-0">
                <a
                  href={menu.path}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-gray-200 hover:text-blue-400
                  transition-colors duration-300 font-medium"
                >
                  {menu.title}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

    </nav>
  );
};

export default Navbar;
