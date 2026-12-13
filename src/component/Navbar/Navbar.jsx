
import React, { useState } from "react";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const { language, changeLanguage, t } = useLanguage();

  const NavbarMenu = [
    { id: 1, title: t("home"), path: "#Home" },
    { id: 2, title: t("courses"), path: "#Courses" },
    { id: 3, title: t("about"), path: "#About" },
    { id: 4, title: t("team"), path: "#Team" },
    { id: 5, title: t("contact"), path: "#Contact" },
  ];

  const isMarathi = language === "mr" || language === "Marathi";

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#101c35]/95 backdrop-blur-xl text-white z-50 border-b border-white/10 shadow-lg shadow-black/20">

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4 sm:px-6 py-3 flex justify-between items-center gap-3"
      >

        {/* Logo */}
        <a
          href="#Home"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
            <span className="text-white text-xl font-extrabold">S</span>
          </div>

          <div className="flex flex-col leading-tight">
            <span className="font-extrabold text-lg sm:text-xl tracking-wide text-white">
              Systel
            </span>
            <span className="text-[10px] sm:text-xs text-cyan-300 font-medium tracking-wider">
              COMPUTER CENTRE
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-3">
            {NavbarMenu.map((menu) => (
              <li key={menu.id}>
                <a
                  href={menu.path}
                  className="relative inline-block py-2 px-3 text-gray-300 hover:text-cyan-300 font-medium text-sm transition-colors duration-300 group"
                >
                  {menu.title}

                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] rounded-full bg-gradient-to-r from-blue-400 to-cyan-300 group-hover:w-3/4 transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">

          {/* Language Switcher */}
          <div className="flex items-center bg-[#172944] rounded-full p-1 border border-white/10 shadow-inner">
            <button
              onClick={() => changeLanguage("en")}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                language === "en"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              EN
            </button>

            <button
              onClick={() => changeLanguage("mr")}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                isMarathi
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              मराठी
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-2xl text-white hover:bg-blue-500/20 hover:text-cyan-300 transition-all duration-300"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <IoMdClose /> : <IoMdMenu />}
          </button>

        </div>
      </motion.div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-[#142541] border-t border-white/10"
          >
            <ul className="container mx-auto px-5 py-3 flex flex-col">
              {NavbarMenu.map((menu, index) => (
                <motion.li
                  key={menu.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-white/10 last:border-0"
                >
                  <a
                    href={menu.path}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-3.5 text-gray-300 hover:text-cyan-300 font-medium transition-colors duration-300 group"
                  >
                    {menu.title}

                    <span className="text-cyan-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                      →
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;
