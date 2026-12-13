
import React, { useState, useEffect } from "react";
import BannerPng from "../../assets/education.png";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaGraduationCap } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

const Banner = () => {
  const { language } = useLanguage();

  const currentLanguage =
    language === "mr" || language === "Marathi" ? "mr" : "en";

  const content = {
    en: {
      welcome: "Welcome to Systel Computer Centre",
      looking: "Looking to",
      skillWords: ["Skill?", "Upskill?", "Reskill?"],
      descriptionTitle: "You've come to the right place!",
      description:
        "Discover professional computer courses, develop practical skills and take the next step towards a successful career.",
      tagline: "LEARN • GROW • SUCCEED",
      button: "Explore Courses",
      badge: "Your Learning Journey Starts Here",
    },

    mr: {
      welcome: "सिस्टेल कॉम्प्युटर सेंटरमध्ये आपले स्वागत आहे",
      looking: "तुम्हाला हवे आहे का?",
      skillWords: ["नवीन कौशल्य?", "कौशल्यवृद्धी?", "नवीन सुरुवात?"],
      descriptionTitle: "तुम्ही योग्य ठिकाणी आला आहात!",
      description:
        "व्यावसायिक कॉम्प्युटर कोर्सेस शिका, प्रात्यक्षिक कौशल्ये विकसित करा आणि यशस्वी करिअरच्या दिशेने पुढचे पाऊल टाका.",
      tagline: "शिका • प्रगती करा • यशस्वी व्हा",
      button: "कोर्सेस पहा",
      badge: "तुमच्या शिक्षणाचा प्रवास येथे सुरू होतो",
    },
  };

  const text = content[currentLanguage];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);

    const interval = setInterval(() => {
      setIndex(
        (prev) => (prev + 1) % content[currentLanguage].skillWords.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [currentLanguage]);

  // Skill / Upskill / Reskill transition
  const wordVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section className="relative bg-[#101c35] text-white overflow-hidden">

      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="container relative z-10 mx-auto px-5 sm:px-8 max-w-7xl">

        <div className="min-h-[620px] md:min-h-[680px] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center py-14 md:py-16">

          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative flex justify-center items-center order-1 md:order-1"
          >

            {/* Image Glow */}
            <div className="absolute w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[430px] md:h-[430px] rounded-full bg-blue-500/15 blur-[70px]" />

            {/* Decorative Circle */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[280px] h-[280px] sm:w-[390px] sm:h-[390px] md:w-[470px] md:h-[470px] rounded-full border border-dashed border-blue-400/20"
            />

            <motion.img
              src={BannerPng}
              alt="Education and Computer Learning"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 w-[280px] sm:w-[380px] md:w-full md:max-w-[520px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
            />

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-4 left-0 sm:left-5 md:left-0 z-20 bg-[#1c2d4a]/90 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <FaGraduationCap size={21} />
                </div>

                <div>
                  <p className="text-white text-xs font-bold">
                    Systel Computer Centre
                  </p>

                  <p className="text-gray-400 text-[11px] mt-1">
                    {text.badge}
                  </p>
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right - Content */}
          <div className="flex flex-col justify-center text-center md:text-left order-2 md:order-2">

            {/* Welcome Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center md:justify-start mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/20 bg-blue-400/10 text-blue-300 text-xs sm:text-sm font-semibold tracking-wide">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                {text.welcome}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.15] tracking-tight"
            >
              {text.looking}

              <span className="block mt-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 min-h-[1.3em]">

                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${currentLanguage}-${text.skillWords[index]}`}
                    variants={wordVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.5 }}
                    className="inline-block"
                  >
                    {text.skillWords[index]}
                  </motion.span>
                </AnimatePresence>

              </span>
            </motion.h1>

            {/* Description Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl sm:text-2xl font-bold text-white mt-6"
            >
              {text.descriptionTitle}
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-400 text-sm sm:text-base md:text-lg leading-8 mt-4 max-w-xl mx-auto md:mx-0"
            >
              {text.description}
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-cyan-400 text-sm font-bold tracking-[2px] mt-6"
            >
              {text.tagline}
            </motion.p>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 flex justify-center md:justify-start"
            >
              <a
                href="#Courses"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm sm:text-base shadow-xl shadow-blue-900/30 hover:shadow-cyan-500/20 hover:-translate-y-1 transition-all duration-300"
              >
                {text.button}

                <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Banner;
