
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
      y: 50,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        duration: 0.5,
        delay: delay,
        ease: "easeInOut",
      },
    },
  };
};

const Hero = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const text = {
    en: {
      welcome: "Welcome to Systel Computer Centre",
      headingStart: "Creating a",
      headingHighlight: "Knowledge",
      headingEnd: "Lit World",
      description:
        "Learn new skills, explore opportunities, and build a brighter future with quality computer education.",
      button: "Get Started",
    },

    mr: {
      welcome: "सिस्टेल कॉम्प्युटर सेंटरमध्ये आपले स्वागत आहे",
      headingStart: "ज्ञानाने",
      headingHighlight: "समृद्ध",
      headingEnd: "जग घडवूया",
      description:
        "नवीन कौशल्ये शिका, विविध संधी शोधा आणि दर्जेदार संगणक शिक्षणाच्या माध्यमातून उज्ज्वल भविष्य घडवा.",
      button: "सुरुवात करा",
    },
  };

  const t = isMarathi ? text.mr : text.en;

  return (
    <section
      id="Home"
      className="bg-[#101c35] text-white overflow-hidden relative"
    >
      <Navbar />

      <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[650px]">

        {/* Brand Info */}
        <div className="flex flex-col justify-center py-14 md:py-0 relative z-20">
          <div className="text-center md:text-left space-y-8 lg:max-w-[520px]">

            <motion.div
              variants={FadeUp(0.4)}
              initial="initial"
              animate="animate"
            >
              <p className="text-blue-400 text-xl md:text-2xl font-semibold mb-4">
                {t.welcome}
              </p>

              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight">
                {t.headingStart}{" "}
                <span className="text-blue-400">
                  {t.headingHighlight}{" "}
                </span>
                {t.headingEnd}
              </h1>

              <p className="text-gray-300 text-base md:text-lg mt-6 leading-relaxed">
                {t.description}
              </p>
            </motion.div>

            {/* Button */}
            <motion.div
              variants={FadeUp(0.7)}
              initial="initial"
              animate="animate"
              className="flex justify-center md:justify-start"
            >
              <a href="#Courses">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold flex items-center gap-2 shadow-lg shadow-blue-900/30 transition-all duration-300 group">
                  {t.button}

                  <IoIosArrowRoundForward className="text-2xl group-hover:translate-x-2 group-hover:-rotate-45 transition-all duration-300" />
                </button>
              </a>
            </motion.div>

          </div>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center items-center relative py-10 md:py-0">

          {/* Background Glow */}
          <div className="absolute w-[280px] h-[280px] md:w-[450px] md:h-[450px] bg-blue-500/20 rounded-full blur-[90px]"></div>

          <motion.img
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.4,
              ease: "easeInOut",
            }}
            src={HeroPng}
            alt="Systel Computer Education"
            className="w-[320px] sm:w-[400px] xl:w-[550px] relative z-10 drop-shadow-2xl"
          />

        </div>
      </div>
    </section>
  );
};

export default Hero;
