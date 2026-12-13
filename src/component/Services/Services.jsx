
import React from "react";
import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare, FaGraduationCap } from "react-icons/fa6";
import { useLanguage } from "../../context/LanguageContext";

import MSCIT from "../../assets/MSCIT.png";
import klic from "../../assets/klic.webp";
import iLike from "../../assets/ilike.webp";
import DeepPng from "../../assets/deep.webp";
import excel from "../../assets/excel.jpg";
import cProgramming from "../../assets/cprogramming.jpg";
import graphicDesigning from "../../assets/graphicDesigning.jpg";
import python from "../../assets/python.jpg";
import videoEditing from "../../assets/videoEditing.jpg";
import webDesigning from "../../assets/webDesigning.jpg";
import computerTyping from "../../assets/computerTyping.jpg";

const programs = [
  {
    title: "MS-CIT",
    image: MSCIT,
    link: "https://www.mkcl.org/#/courses/ms-cit",
  },
  {
    title: "KLiC Diploma",
    image: klic,
    link: "https://www.mkcl.org/#/courses",
  },
  {
    title: "Digital Marketing",
    image: iLike,
    link: "https://www.mkcl.org/#/solutions/ilike",
  },
  {
    title: "Tally",
    image: DeepPng,
    link: "https://www.mkcl.org/#/solutions/deep",
  },
  {
    title: "ADVANCED EXCEL",
    image: excel,
    link: "https://www.mkcl.org/courses/",
  },
  {
    title: "C Programming",
    image: cProgramming,
    link: "https://www.mkcl.org/courses/",
  },
  {
    title: "Graphic Designing",
    image: graphicDesigning,
    link: "https://www.mkcl.org/courses/",
  },
  {
    title: "Python Programming",
    image: python,
    link: "https://www.mkcl.org/courses/",
  },
  {
    title: "Video Editing",
    image: videoEditing,
    link: "https://www.mkcl.org/courses/",
  },
  {
    title: "Web Designing",
    image: webDesigning,
    link: "https://www.mkcl.org/courses/",
  },
  {
    title: "Computer Typing",
    image: computerTyping,
    link: "https://www.mkcl.org/courses/",
  },
];

const SlideUp = (delay) => ({
  initial: {
    opacity: 0,
    y: 30,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay,
      ease: "easeOut",
    },
  },
});

const Services = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr" || language === "Marathi";

  const text = {
    en: {
      tagline: "LEARN • GROW • SUCCEED",
      heading: "Courses in",
      highlight: "Demand",
      description:
        "Explore our professional courses and upgrade your skills to build a successful career.",
      bottom:
        "Start learning today and take the next step towards your career!",
      explore: "Explore Course",
    },
    mr: {
      tagline: "शिका • प्रगती करा • यशस्वी व्हा",
      heading: "मागणी असलेले",
      highlight: "अभ्यासक्रम",
      description:
        "आमचे व्यावसायिक अभ्यासक्रम शिका आणि तुमची कौशल्ये विकसित करून यशस्वी करिअर घडवा.",
      bottom:
        "आजच शिकायला सुरुवात करा आणि तुमच्या करिअरच्या दिशेने पुढचे पाऊल टाका!",
      explore: "अभ्यासक्रम पाहा",
    },
  };

  const t = isMarathi ? text.mr : text.en;

  return (
    <section
      id="Courses"
      className="relative bg-[#101c35] text-white py-16 md:py-20 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 mb-4">
            <FaGraduationCap className="text-cyan-400 text-sm" />

            <p className="text-cyan-300 text-xs font-bold tracking-[2px] uppercase">
              {t.tagline}
            </p>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            {t.heading}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              {t.highlight}
            </span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            {t.description}
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-5" />
        </motion.div>

        {/* Course Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">

          {programs.map((program, index) => (
            <motion.a
              key={program.title}
              href={program.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={SlideUp(index * 0.05)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              whileHover={{ y: -7 }}
              className="group relative block rounded-2xl p-[1px] bg-gradient-to-br from-white/15 to-white/5 hover:from-blue-400/70 hover:to-cyan-400/70 transition-all duration-300"
            >
              <div className="relative bg-[#172944] rounded-2xl p-3 sm:p-4 h-full min-h-[215px] sm:min-h-[235px] flex flex-col overflow-hidden">

                {/* Card Glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Image Area */}
                <div className="relative w-full h-[135px] sm:h-[150px] flex items-center justify-center bg-gradient-to-br from-[#edf4ff] to-[#dceaff] rounded-xl overflow-hidden border border-blue-100/50">

                  <img
                    src={program.image}
                    alt={program.title}
                    loading="lazy"
                    className="w-full h-full object-contain p-3 group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Hover Icon */}
                  <div className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-white/90 text-blue-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <FaArrowUpRightFromSquare className="text-xs" />
                  </div>
                </div>

                {/* Course Title */}
                <div className="relative flex-1 flex items-center justify-between gap-2 pt-3 px-1">

                  <h2 className="text-sm sm:text-base font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors duration-300">
                    {program.title}
                  </h2>

                  <span className="text-cyan-400 text-lg opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                    →
                  </span>

                </div>

              </div>
            </motion.a>
          ))}

        </div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-10 md:mt-12"
        >
          <p className="text-gray-400 text-xs sm:text-sm">
            {t.bottom}
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
