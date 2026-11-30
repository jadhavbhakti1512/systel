
import React from "react";
import { motion } from "framer-motion";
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

const SlideLeft = (delay) => ({
  initial: { opacity: 0, y: 35 },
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
  const isMarathi = language === "mr";

  const text = {
    en: {
      tagline: "Learn • Grow • Succeed",
      heading: "Courses in",
      highlight: "Demand",
      description:
        "Explore our professional courses and upgrade your skills to build a successful career.",
      bottom:
        "Start learning today and take the next step towards your career!",
    },
    mr: {
      tagline: "शिका • प्रगती करा • यशस्वी व्हा",
      heading: "मागणी असलेले",
      highlight: "अभ्यासक्रम",
      description:
        "आमचे व्यावसायिक अभ्यासक्रम शिका आणि तुमची कौशल्ये विकसित करून यशस्वी करिअर घडवा.",
      bottom:
        "आजच शिकायला सुरुवात करा आणि तुमच्या करिअरच्या दिशेने पुढचे पाऊल टाका!",
    },
  };

  const t = isMarathi ? text.mr : text.en;

  return (
    <section
      id="Courses"
      className="bg-gradient-to-br from-[#101c35] via-[#172b4d] to-[#101c35] overflow-hidden"
    >
      <div className="container mx-auto px-4 py-16">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <p className="text-sm font-semibold tracking-[3px] text-blue-400 uppercase mb-3">
            {t.tagline}
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-white pb-4">
            {t.heading}{" "}
            <span className="text-blue-400">
              {t.highlight}
            </span>
          </h1>

          <p className="text-gray-300 text-base max-w-2xl mx-auto">
            {t.description}
          </p>

          <div className="w-20 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>

        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 md:gap-7">

          {programs.map((program, index) => (
            <a
              key={program.title}
              href={program.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >

              <motion.div
                variants={SlideLeft(index * 0.06)}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="group bg-white border border-white/10 rounded-2xl
                flex flex-col items-center text-center
                h-[255px] w-full p-4
                shadow-lg shadow-black/20
                hover:shadow-2xl hover:shadow-blue-950/40
                hover:-translate-y-2
                transition-all duration-300"
              >

                {/* Image Area */}
                <div
                  className="w-full h-[155px] flex items-center justify-center
                  bg-gradient-to-br from-[#eaf2ff] to-[#dbeafe]
                  rounded-xl mb-4 overflow-hidden
                  border border-blue-100
                  group-hover:from-blue-100 group-hover:to-sky-100
                  transition-all duration-300"
                >

                  <img
                    src={program.image}
                    alt={program.title}
                    loading="lazy"
                    className="w-full h-full object-contain p-3
                    group-hover:scale-105 transition-transform duration-500"
                  />

                </div>

                {/* Course Title */}
                <div className="flex-1 flex items-center justify-center w-full px-1">

                  <h2
                    className="text-sm md:text-base font-bold
                    text-[#263957] leading-5 text-center
                    group-hover:text-blue-600 transition-colors duration-300"
                  >
                    {program.title}
                  </h2>

                </div>

              </motion.div>

            </a>
          ))}

        </div>

        {/* Bottom Text */}
        <div className="text-center mt-12">

          <p className="text-gray-300 text-sm">
            {t.bottom}
          </p>

        </div>

      </div>
    </section>
  );
};

export default Services;
