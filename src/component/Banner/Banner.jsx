
import React, { useState, useEffect } from "react";
import BannerPng from "../../assets/education.png";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";

const Banner = () => {
  const { language } = useLanguage();

  // Language value normalize
  const currentLanguage =
    language === "mr" || language === "Marathi" ? "mr" : "en";

  const content = {
    en: {
      welcome: "Welcome to Systel Computer Centre",
      looking: "Looking to",
      skillWords: ["Skill?", "Upskill?", "Reskill?"],
      descriptionTitle: "You have come to the right place!",
      description:
        "Discover professional computer courses, develop practical skills and take the next step towards a successful career.",
      tagline: "LEARN • GROW • SUCCEED",
      button: "Explore Courses",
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
    },
  };

  const text = content[currentLanguage];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % content[currentLanguage].skillWords.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentLanguage]);

  const wordVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section className="bg-[#101c35] text-white overflow-hidden">
      <div className="container mx-auto px-5 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-center">

        {/* Banner Image */}
        <div className="flex justify-center items-center">
          <motion.img
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src={BannerPng}
            alt="Education Banner"
            className="w-[280px] sm:w-[350px] md:max-w-[450px] object-contain drop-shadow-2xl"
          />
        </div>

        {/* Banner Text */}
        <div className="flex flex-col justify-center">
          <div className="text-center md:text-left space-y-6">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-blue-400 font-semibold tracking-[3px] uppercase text-sm"
            >
              {text.welcome}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold leading-tight"
            >
              {text.looking}

              <span className="block text-blue-400 mt-2 min-h-[1.2em]">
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

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-300 text-lg md:text-xl leading-8 max-w-xl mx-auto md:mx-0"
            >
              {text.descriptionTitle}
              <br />
              {text.description}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-blue-300 font-semibold tracking-wider text-sm"
            >
              {text.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-3"
            >
              <a
                href="#Courses"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-blue-900/40 transition-all duration-300 hover:-translate-y-1"
              >
                {text.button}
                <span className="text-xl">→</span>
              </a>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;
