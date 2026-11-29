
import React, { useState, useEffect } from "react";
import BannerPng from "../../assets/education.png";
import { motion, AnimatePresence } from "framer-motion";

const Banner = () => {
  const skillWords = ["Skill?", "Upskill?", "Reskill?"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % skillWords.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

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

            {/* Small Heading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-blue-400 font-semibold tracking-[3px] uppercase text-sm"
            >
              Welcome to Systel Computer Centre
            </motion.p>


            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold leading-tight"
            >

              Looking to

              <span className="block text-blue-400 mt-2 min-h-[1.2em]">

                <AnimatePresence mode="wait" initial={false}>

                  <motion.span
                    key={skillWords[index]}
                    variants={wordVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.5 }}
                    className="inline-block"
                  >
                    {skillWords[index]}
                  </motion.span>

                </AnimatePresence>

              </span>

            </motion.h1>


            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-300 text-lg md:text-xl leading-8 max-w-xl mx-auto md:mx-0"
            >
              You have come to the right place!

              <br />

              Discover professional computer courses, develop practical
              skills and take the next step towards a successful career.
            </motion.p>


            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-blue-300 font-semibold tracking-wider text-sm"
            >
              LEARN • GROW • SUCCEED
            </motion.p>


            {/* Explore Courses Button */}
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
                Explore Courses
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
