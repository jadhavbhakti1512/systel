
import React from "react";
import g1 from "../../assets/g1.jpeg";
import g2 from "../../assets/g2.jpeg";
import g3 from "../../assets/g3.jpeg";
import g4 from "../../assets/g4.jpeg";
import g5 from "../../assets/g5.jpeg";
import { useLanguage } from "../../context/LanguageContext";

const Gallery = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const content = {
    en: {
      subtitle: "Memories & Moments",
      heading: "Our",
      headingHighlight: "Gallery",
      description:
        "Explore our workplace, team, and events. Every picture tells a story of our journey.",
      images: [
        {
          title: "Achievement Award",
          desc: "Honored for achieving the highest number of admissions.",
        },
        {
          title: "Collaboration Award",
          desc: "Recognized for outstanding teamwork and partnership.",
        },
        {
          title: "Office Pride",
          desc: "Celebrating our spirit under the Indian flag.",
        },
        {
          title: "Innovative Projects",
          desc: "Delivering creative and impactful solutions.",
        },
        {
          title: "Team Events",
          desc: "Building stronger bonds through fun and collaboration.",
        },
      ],
    },

    mr: {
      subtitle: "आठवणी आणि खास क्षण",
      heading: "आमची",
      headingHighlight: "गॅलरी",
      description:
        "आमचे कार्यालय, टीम आणि विविध कार्यक्रमांचे क्षण पाहा. प्रत्येक फोटो आमच्या प्रवासाची एक खास गोष्ट सांगतो.",
      images: [
        {
          title: "उत्कृष्ट कामगिरी पुरस्कार",
          desc: "सर्वाधिक प्रवेश मिळवल्याबद्दल मिळालेला सन्मान.",
        },
        {
          title: "सहकार्य पुरस्कार",
          desc: "उत्कृष्ट टीमवर्क आणि सहकार्याबद्दल मिळालेली ओळख.",
        },
        {
          title: "आमच्या कार्यालयाचा अभिमान",
          desc: "भारतीय ध्वजाखाली अभिमानाने साजरा केलेला क्षण.",
        },
        {
          title: "नाविन्यपूर्ण प्रकल्प",
          desc: "सर्जनशील आणि प्रभावी उपाय सादर करताना.",
        },
        {
          title: "टीममधील कार्यक्रम",
          desc: "आनंद आणि सहकार्यातून नाती अधिक दृढ करताना.",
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
    <section className="py-16 bg-gradient-to-br from-[#101c35] via-[#172b4d] to-[#101c35] overflow-hidden">

      {/* Heading */}
      <div className="text-center mb-12 px-4">
        <p className="text-blue-400 font-semibold tracking-[3px] uppercase text-sm mb-3">
          {text.subtitle}
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {text.heading}{" "}
          <span className="text-blue-400">
            {text.headingHighlight}
          </span>
        </h2>

        <p className="text-gray-300 max-w-xl mx-auto text-base md:text-lg">
          {text.description}
        </p>
      </div>

      {/* Gallery Slider */}
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-scroll gap-8 items-center">
          {[...galleryImages, ...galleryImages].map((img, index) => (
            <div
              key={index}
              className="w-[400px] h-[260px] flex-shrink-0 rounded-2xl overflow-hidden relative group cursor-pointer border border-white/10 shadow-xl shadow-black/30 transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/50"
            >
              {/* Image */}
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071326]/95 via-[#101c35]/35 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Blue Accent */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-sky-300"></div>

              {/* Text */}
              <div className="absolute bottom-5 left-5 right-5 text-white transition-all duration-500 group-hover:bottom-7">
                <h3 className="text-xl font-semibold drop-shadow-lg">
                  {img.title}
                </h3>

                <p className="text-sm md:text-base text-gray-200 mt-2 drop-shadow-lg">
                  {img.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Animation */}
      <style>
        {`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .animate-scroll {
            display: flex;
            width: max-content;
            animation: scroll 25s linear infinite;
          }

          .animate-scroll:hover {
            animation-play-state: paused;
          }

          @media (max-width: 768px) {
            .animate-scroll > div {
              width: 320px;
              height: 220px;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Gallery;
