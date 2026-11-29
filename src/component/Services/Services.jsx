
import React from "react";
import { motion } from "framer-motion";

import MSCIT from "../../assets/MSCIT.png";
import klic from "../../assets/klic.webp";
import iLike from "../../assets/ilike.webp";
import DeepPng from "../../assets/deep.webp";

const programs = [
  {
    title: "DIGITAL LITERACY",
    image: MSCIT,
    delay: 0.2,
    link: "https://www.mkcl.org/#/courses/ms-cit"
  },
  {
    title: "KNOWLEDGE LIT CAREERS",
    image: klic,
    delay: 0.3,
    link: "https://www.mkcl.org/#/courses"
  },
  {
    title: "KNOWLEDGE EMPOWERMENT",
    image: iLike,
    delay: 0.4,
    link: "https://www.mkcl.org/#/solutions/ilike"
  },
  {
    title: "DIGITAL EMPLOYABILITY",
    image: DeepPng,
    delay: 0.5,
    link: "https://www.mkcl.org/#/solutions/deep"
  },
];

const SlideLeft = (delay) => ({
  initial: { opacity: 0, x: 50 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      delay,
      ease: "easeInOut",
    },
  },
});

const Services = () => {
  return (
    <section id="Courses" className="bg-white">
      <div className="container pb-14 pt-16 mx-auto px-4">

        <h1 className="text-4xl font-bold text-left pb-3">
          Courses in Demand
        </h1>

        <p className="text-gray-800 pb-10">
          Stand out by taking up courses to skill, reskill and upskill.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">

          {programs.map((program, index) => (
            <a
              key={index}
              href={program.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >

              <motion.div
                variants={SlideLeft(program.delay)}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="bg-[#f4f4f4] rounded-2xl flex flex-col items-center justify-between text-center p-5 h-[280px] w-full hover:bg-white hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >

                {/* Course Image */}
                <div className="w-full h-[170px] flex items-center justify-center">
                  <img
                    src={program.image}
                    alt={program.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Course Title */}
                <div className="h-[60px] flex items-center justify-center">
                  <h2 className="text-base font-semibold text-gray-700 leading-6 text-center">
                    {program.title}
                  </h2>
                </div>

              </motion.div>

            </a>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;
