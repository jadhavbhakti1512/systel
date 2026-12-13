
import React from "react";
import Navbar from "../Navbar/Navbar";
import { IoIosArrowRoundForward } from "react-icons/io";
import HeroPng from "../../assets/hero.png";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";

export const FadeUp = (delay) => {
  return {
    initial: {
      opacity: 0,
      y: 35,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        duration: 0.6,
        delay: delay,
        ease: "easeOut",
      },
    },
  };
};

const Hero = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr" || language === "Marathi";

  const text = {
    en: {
      welcome: "Welcome to Systel Computer Centre",
      headingStart: "Creating a",
      headingHighlight: "Knowledge",
      headingEnd: "Lit World",
      description:
        "Learn new skills, explore opportunities, and build a brighter future with quality computer education.",
      button: "Get Started",
      badge: "Learn Today, Lead Tomorrow",
    },

    mr: {
      welcome: "सिस्टेल कॉम्प्युटर सेंटरमध्ये आपले स्वागत आहे",
      headingStart: "ज्ञानाने",
      headingHighlight: "समृद्ध",
      headingEnd: "जग घडवूया",
      description:
        "नवीन कौशल्ये शिका, विविध संधी शोधा आणि दर्जेदार संगणक शिक्षणाच्या माध्यमातून उज्ज्वल भविष्य घडवा.",
      button: "सुरुवात करा",
      badge: "आज शिका, उद्या नेतृत्व करा",
    },
  };

  const t = isMarathi ? text.mr : text.en;

  return (
    <section
      id="Home"
      className="bg-[#101c35] text-white overflow-hidden relative"
    >
      <Navbar />

      {/* Background Effects */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Subtle Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="container relative z-10 mx-auto grid grid-cols-1 md:grid-cols-2 items-center min-h-[620px] lg:min-h-[680px] px-5 sm:px-8">

        {/* Brand Info */}
        <div className="flex flex-col justify-center py-14 md:py-10 relative z-20">

          <div className="text-center md:text-left space-y-7 lg:max-w-[530px]">

            {/* Welcome */}
            <motion.div
              variants={FadeUp(0.2)}
              initial="initial"
              animate="animate"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

                <p className="text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide">
                  {t.welcome}
                </p>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-[1.15] tracking-tight">
                {t.headingStart}{" "}

                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400">
                  {t.headingHighlight}
                </span>{" "}

                {t.headingEnd}
              </h1>

              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base md:text-lg mt-6 leading-relaxed max-w-lg mx-auto md:mx-0">
                {t.description}
              </p>
            </motion.div>

            {/* Button */}
            <motion.div
              variants={FadeUp(0.5)}
              initial="initial"
              animate="animate"
              className="flex justify-center md:justify-start"
            >
              <a href="#Courses">
                <button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-7 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-blue-900/30 transition-all duration-300 group">
                  {t.button}

                  <IoIosArrowRoundForward className="text-2xl group-hover:translate-x-2 group-hover:-rotate-45 transition-all duration-300" />
                </button>
              </a>
            </motion.div>

            {/* Small Badge */}
            <motion.div
              variants={FadeUp(0.7)}
              initial="initial"
              animate="animate"
              className="flex justify-center md:justify-start"
            >
              <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm">
                <span className="w-8 h-px bg-cyan-500" />
                {t.badge}
              </div>
            </motion.div>

          </div>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center items-center relative py-8 md:py-0">

          {/* Image Glow */}
          <div className="absolute w-[260px] h-[260px] sm:w-[350px] sm:h-[350px] lg:w-[440px] lg:h-[440px] bg-blue-500/20 rounded-full blur-[90px]" />

          {/* Decorative Circle */}
          <div className="absolute w-[250px] h-[250px] sm:w-[340px] sm:h-[340px] lg:w-[420px] lg:h-[420px] rounded-full border border-blue-400/10" />

          <div className="absolute w-[210px] h-[210px] sm:w-[290px] sm:h-[290px] lg:w-[360px] lg:h-[360px] rounded-full border border-cyan-400/10 border-dashed" />

          {/* Image */}
          <motion.img
            initial={{ x: 50, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: "easeOut",
            }}
            whileHover={{ scale: 1.03 }}
            src={HeroPng}
            alt="Systel Computer Education"
            className="w-[280px] sm:w-[360px] lg:w-[440px] xl:w-[500px] max-w-full relative z-10 drop-shadow-2xl"
          />

          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-8 right-2 sm:right-8 lg:right-0 z-20 bg-[#172944]/90 backdrop-blur-lg border border-white/10 rounded-xl px-4 py-3 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <span className="text-white text-lg font-bold">S</span>
              </div>

              <div>
                <p className="text-white text-sm font-bold">
                  Systel
                </p>
                <p className="text-gray-400 text-[10px]">
                  Computer Centre
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
