
import React from "react";
import { motion } from "framer-motion";
import {
  FaImages,
  FaArrowRight,
} from "react-icons/fa";

import g1 from "../../assets/g1.jpeg";
import g2 from "../../assets/g2.jpeg";
import g3 from "../../assets/g3.jpeg";
import g4 from "../../assets/g4.jpeg";
import g5 from "../../assets/g5.jpeg";

import { useLanguage } from "../../context/LanguageContext";

const Gallery = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr" || language === "Marathi";

  const content = {
    en: {
      subtitle: "MEMORIES & MOMENTS",
      heading: "Our",
      headingHighlight: "Gallery",
      description:
        "A glimpse of our journey, achievements, teamwork and memorable moments.",
      images: [
        {
          title: "Achievement Award",
          desc: "Honored for achieving the highest number of admissions.",
          number: "01",
        },
        {
          title: "Collaboration Award",
          desc: "Recognized for outstanding teamwork and partnership.",
          number: "02",
        },
        {
          title: "Office Pride",
          desc: "Celebrating our spirit under the Indian flag.",
          number: "03",
        },
        {
          title: "Innovative Projects",
          desc: "Delivering creative and impactful solutions.",
          number: "04",
        },
        {
          title: "Team Events",
          desc: "Building stronger bonds through fun and collaboration.",
          number: "05",
        },
      ],
    },

    mr: {
      subtitle: "आठवणी आणि खास क्षण",
      heading: "आमची",
      headingHighlight: "गॅलरी",
      description:
        "आमचा प्रवास, यश, टीमवर्क आणि आठवणींमधील काही खास क्षण.",
      images: [
        {
          title: "उत्कृष्ट कामगिरी पुरस्कार",
          desc: "सर्वाधिक प्रवेश मिळवल्याबद्दल मिळालेला सन्मान.",
          number: "०१",
        },
        {
          title: "सहकार्य पुरस्कार",
          desc: "उत्कृष्ट टीमवर्क आणि सहकार्याबद्दल मिळालेली ओळख.",
          number: "०२",
        },
        {
          title: "आमच्या कार्यालयाचा अभिमान",
          desc: "भारतीय ध्वजाखाली अभिमानाने साजरा केलेला क्षण.",
          number: "०३",
        },
        {
          title: "नाविन्यपूर्ण प्रकल्प",
          desc: "सर्जनशील आणि प्रभावी उपाय सादर करताना.",
          number: "०४",
        },
        {
          title: "टीममधील कार्यक्रम",
          desc: "आनंद आणि सहकार्यातून नाती अधिक दृढ करताना.",
          number: "०५",
        },
      ],
    },
  };

  const text = isMarathi ? content.mr : content.en;

  const images = [
    { src: g1 },
    { src: g2 },
    { src: g3 },
    { src: g4 },
    { src: g5 },
  ];

  const galleryImages = images.map((img, index) => ({
    ...img,
    ...text.images[index],
  }));

  return (
    <section className="relative py-16 md:py-20 bg-[#101c35] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12 px-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 mb-4">
            <FaImages className="text-cyan-400 text-sm" />
            <span className="text-cyan-300 text-xs font-bold tracking-[2px] uppercase">
              {text.subtitle}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            {text.heading}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              {text.headingHighlight}
            </span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base mt-4 leading-relaxed">
            {text.description}
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-5" />
        </motion.div>

        {/* Gallery Slider */}
        <div className="relative w-full overflow-hidden">

          {/* Side Fade */}
          <div className="absolute top-0 left-0 h-full w-12 sm:w-20 z-10 bg-gradient-to-r from-[#101c35] to-transparent pointer-events-none" />
          <div className="absolute top-0 right-0 h-full w-12 sm:w-20 z-10 bg-gradient-to-l from-[#101c35] to-transparent pointer-events-none" />

          <div className="gallery-track flex items-center gap-5 sm:gap-6">

            {[...galleryImages, ...galleryImages].map((img, index) => (
              <motion.div
                key={index}
                className="gallery-card relative w-[290px] sm:w-[340px] md:w-[370px] h-[230px] sm:h-[250px] md:h-[265px] flex-shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-[#172944] shadow-xl shadow-black/20 group"
              >

                {/* Image */}
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071326] via-[#071326]/30 to-transparent opacity-90" />

                {/* Top Number */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#101c35]/70 backdrop-blur-md border border-white/10">
                  <span className="text-cyan-300 text-xs font-bold tracking-wider">
                    {img.number}
                  </span>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-300" />

                {/* Text */}
                <div className="absolute bottom-0 left-0 right-0 p-5 transition-transform duration-500 group-hover:-translate-y-1">

                  <h3 className="text-white text-lg sm:text-xl font-bold mb-1.5">
                    {img.title}
                  </h3>

                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed line-clamp-2">
                    {img.desc}
                  </p>

                </div>
              </motion.div>
            ))}

          </div>
        </div>

        {/* Bottom Label */}
        <div className="flex items-center justify-center gap-2 mt-8 text-gray-500 text-xs tracking-wider">
          <span className="w-7 h-px bg-blue-500/50" />
          <span>
            {isMarathi ? "आमच्या प्रवासातील खास क्षण" : "A JOURNEY OF MEMORIES"}
          </span>
          
          <span className="w-7 h-px bg-blue-500/50" />
        </div>

      </div>

      {/* Slider Animation */}
      <style>{`
        @keyframes galleryScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .gallery-track {
          width: max-content;
          animation: galleryScroll 35s linear infinite;
        }

        .gallery-track:hover {
          animation-play-state: paused;
        }

        .gallery-card {
          transition: border-color 0.4s ease, transform 0.4s ease;
        }

        .gallery-card:hover {
          border-color: rgba(56, 189, 248, 0.5);
          transform: translateY(-5px);
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-track {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
};

export default Gallery;
