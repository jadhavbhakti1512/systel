
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  FaPlayCircle,
  FaVideo,
  FaGraduationCap,
  FaStar,
} from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

import systelVideo from "../../assets/v1.mp4";

const VideoSection = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr" || language === "Marathi";

  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  // Automatic Play and Pause
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;

    if (!video || !section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Browser may block autoplay.
            });
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  const content = {
    en: {
      subtitle: "EXPERIENCE SYSTEL",
      heading: "A Glimpse of",
      highlight: "Our Journey",
      description:
        "Discover the learning environment, memorable moments and experiences that make Systel special.",
      bottom: "Learning Today, Leading Tomorrow.",
      badge: "Our Learning Story",
      sideTitle: "More Than Just Education",
      sideDesc:
        "A place where knowledge, skills and confidence come together.",
      tag1: "Learn",
      tag2: "Grow",
      tag3: "Achieve",
    },

    mr: {
      subtitle: "सिस्टेलचा अनुभव",
      heading: "आमच्या प्रवासाची",
      highlight: "एक झलक",
      description:
        "सिस्टेलमधील शिक्षण, आठवणी आणि खास अनुभवांचा एक सुंदर प्रवास.",
      bottom: "आजचे शिक्षण, उद्याचे नेतृत्व.",
      badge: "आमच्या शिक्षणाची कहाणी",
      sideTitle: "शिक्षणाच्या पलीकडे",
      sideDesc:
        "ज्ञान, कौशल्य आणि आत्मविश्वास यांचा सुंदर संगम.",
      tag1: "शिका",
      tag2: "प्रगती करा",
      tag3: "यश मिळवा",
    },
  };

  const text = isMarathi ? content.mr : content.en;

  return (
    <section
      ref={sectionRef}
      className="relative py-14 md:py-16 bg-[#101c35] overflow-hidden"
    >

      {/* Background Effects */}
      <div className="absolute top-10 left-[-100px] w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-0 right-[-100px] w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-9 md:mb-11"
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 mb-4">

            <FaVideo className="text-cyan-400 text-sm" />

            <span className="text-cyan-300 text-[11px] sm:text-xs font-bold tracking-[2px]">
              {text.subtitle}
            </span>

          </div>

          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-white leading-tight">
            {text.heading}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              {text.highlight}
            </span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-sm mt-3 leading-relaxed">
            {text.description}
          </p>

          <div className="w-14 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-5" />

        </motion.div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14">

          {/* Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-full max-w-[245px] sm:max-w-[265px] md:max-w-[275px] flex-shrink-0"
          >

            {/* Glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-[35px] blur-2xl" />

            {/* Video Border */}
            <div className="relative p-[2px] rounded-[26px] bg-gradient-to-br from-blue-400 via-cyan-400 to-blue-600 shadow-xl shadow-blue-500/15">

              <div className="rounded-[24px] overflow-hidden bg-[#071326] border border-white/10">

                <video
                  ref={videoRef}
                  className="w-full aspect-[9/16] object-contain bg-black"
                  controls
                  playsInline
                  muted
                  loop
                  preload="metadata"
                >
                  <source src={systelVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -right-5 top-8 flex items-center gap-2 px-3 py-2 rounded-xl bg-[#172944] border border-cyan-400/20 shadow-lg"
            >
              <FaStar className="text-cyan-400 text-xs" />

              <span className="text-white text-[10px] sm:text-xs font-semibold">
                {text.badge}
              </span>

            </motion.div>

          </motion.div>

          {/* Side Content */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-sm text-center md:text-left"
          >

            <div className="inline-flex items-center justify-center md:justify-start gap-2 mb-4">

              <span className="w-8 h-[2px] bg-cyan-400 rounded-full" />

              <span className="text-cyan-300 text-xs font-bold tracking-[2px]">
                {isMarathi ? "आमचा प्रवास" : "OUR STORY"}
              </span>

            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-4">
              {text.sideTitle}
            </h3>

            <p className="text-gray-400 text-sm leading-7 mb-6">
              {text.sideDesc}
            </p>

            {/* Learning Points */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2">

              {[text.tag1, text.tag2, text.tag3].map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-cyan-200 bg-cyan-400/10 border border-cyan-400/20"
                >
                  {tag}
                </span>
              ))}

            </div>

            {/* Bottom Quote */}
            <div className="mt-7 flex items-center justify-center md:justify-start gap-3 text-gray-300">

              <FaGraduationCap className="text-cyan-400 text-xl" />

              <span className="text-xs sm:text-sm font-medium">
                {text.bottom}
              </span>

            </div>

          </motion.div>

        </div>

        {/* Bottom Decoration */}
        <div className="flex items-center justify-center gap-3 mt-12 text-gray-500">

          <span className="w-10 h-px bg-blue-500/40" />

          <FaPlayCircle className="text-cyan-400 text-xs" />

          <span className="text-[10px] tracking-[2px]">
            {isMarathi ? "सिस्टेल कॉम्प्युटर सेंटर" : "SYSTEL COMPUTER CENTRE"}
          </span>

          <span className="w-10 h-px bg-blue-500/40" />

        </div>

      </div>
    </section>
  );
};

export default VideoSection;
