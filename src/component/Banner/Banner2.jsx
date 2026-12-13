
import React from "react";
import BannerPng from "../../assets/banner.png";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaUsers,
  FaAward,
  FaArrowRight,
  FaHistory,
} from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext.jsx";

const Banner2 = () => {
  const { language } = useLanguage();

  const currentLanguage =
    language === "mr" || language === "Marathi" ? "mr" : "en";

  const content = {
    en: {
      about: "ABOUT OUR INSTITUTE",
      title: "Empowering Minds Through",
      centre: "Digital Education",
      intro: "A journey of learning, growth and excellence since 1999.",
      para1:
        "Systel Computer Centre, Navapur, was established on 19th August 1999 with a mission to promote computer literacy, especially among the Adivasi community. In 2000, the centre became affiliated with Yashwantrao Chavan Maharashtra Open University (YCMOU), Nashik. In 2001, we partnered with MKCL and introduced the MS-CIT course, bringing digital education closer to remote communities.",
      para2:
        "Over the years, we expanded our educational journey through MKCL's KLiC Courses, KLiC Diploma, and YCMOU's online and offline programmes, helping young learners develop practical skills and become career-ready professionals.",
      para3:
        "Since 1999, we have educated more than 15,000 learners, with hundreds of students successfully building careers in the IT sector. We continue to work towards making quality IT education accessible to everyone.",
      button: "Join Our Centre",
      stats: ["Established", "Learners Educated", "Years of Excellence"],
      highlight: "Building Digital Futures Since 1999",
    },

    mr: {
      about: "आमच्या संस्थेबद्दल",
      title: "डिजिटल शिक्षणातून",
      centre: "उज्ज्वल भविष्य",
      intro: "१९९९ पासून शिक्षण, प्रगती आणि उत्कृष्टतेचा प्रवास.",
      para1:
        "सिस्टेल कॉम्प्युटर सेंटर, नवापूरची स्थापना १९ ऑगस्ट १९९९ रोजी विशेषतः आदिवासी समाजामध्ये संगणक साक्षरता वाढवण्याच्या उद्देशाने करण्यात आली. २००० मध्ये या सेंटरला यशवंतराव चव्हाण महाराष्ट्र मुक्त विद्यापीठ (YCMOU), नाशिक यांची संलग्नता मिळाली. २००१ मध्ये MKCL सोबत भागीदारी करून MS-CIT कोर्स सुरू केला आणि दुर्गम भागात डिजिटल शिक्षणाचा प्रसार केला.",
      para2:
        "पुढील काळात MKCL चे KLiC कोर्सेस, KLiC डिप्लोमा तसेच YCMOU च्या ऑनलाइन आणि ऑफलाइन अभ्यासक्रमांच्या माध्यमातून विद्यार्थ्यांना व्यावहारिक कौशल्ये आणि रोजगाराभिमुख शिक्षण देण्यावर भर दिला.",
      para3:
        "१९९९ पासून आजपर्यंत आम्ही १५,००० हून अधिक विद्यार्थ्यांना शिक्षण दिले आहे. शेकडो विद्यार्थ्यांनी IT क्षेत्रात यशस्वी करिअर घडवले आहे. दर्जेदार IT शिक्षण सर्वांपर्यंत पोहोचवण्यासाठी आम्ही सातत्याने प्रयत्नशील आहोत.",
      button: "आत्ताच प्रवेश घ्या",
      stats: ["स्थापना वर्ष", "शिक्षित विद्यार्थी", "उत्कृष्टतेची वर्षे"],
      highlight: "१९९९ पासून डिजिटल भविष्याची निर्मिती",
    },
  };

  const text = content[currentLanguage];

  const stats = [
    {
      number: "1999",
      label: text.stats[0],
      icon: <FaHistory />,
    },
    {
      number: "15,000+",
      label: text.stats[1],
      icon: <FaUsers />,
    },
    {
      number: "25+",
      label: text.stats[2],
      icon: <FaAward />,
    },
  ];

  return (
    <section
      id="About"
      className="relative overflow-hidden bg-[#101c35] text-white py-14 md:py-20"
    >
      {/* Background Effects */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <span className="text-cyan-400 text-xs sm:text-sm font-bold tracking-[3px]">
            {text.about}
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mt-4 leading-tight">
            {text.title}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mt-2">
              {text.centre}
            </span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-5" />

          <p className="text-gray-400 mt-4 text-xs sm:text-sm md:text-base">
            {text.intro}
          </p>
        </motion.div>

        {/* Main Two Column Layout */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-7 lg:gap-10 items-center">

          {/* LEFT - About Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0 flex flex-col justify-center"
          >
            {/* Highlight */}
            <div className="inline-flex items-center gap-2 px-2 sm:px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-400/20 w-fit">
              <FaGraduationCap className="text-cyan-400 text-sm sm:text-lg shrink-0" />

              <span className="text-blue-200 text-[9px] sm:text-xs font-semibold leading-tight">
                {text.highlight}
              </span>
            </div>

            {/* Description */}
            <div className="space-y-3 sm:space-y-4 text-gray-300 text-[10px] sm:text-xs md:text-sm leading-relaxed sm:leading-6 mt-4 sm:mt-6">

              <p className="border-l-2 border-blue-500 pl-2 sm:pl-4">
                {text.para1}
              </p>

              <p className="border-l-2 border-cyan-500 pl-2 sm:pl-4">
                {text.para2}
              </p>

              <p className="border-l-2 border-blue-500 pl-2 sm:pl-4">
                {text.para3}
              </p>

            </div>

            {/* Button */}
            <div className="pt-4 sm:pt-6">
              <motion.a
                href="https://wa.me/919923181557"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-3 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-[10px] sm:text-sm shadow-lg shadow-blue-900/30 transition-all duration-300"
              >
                {text.button}
                <FaArrowRight />
              </motion.a>
            </div>
          </motion.div>

          {/* RIGHT - Image and Statistics */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0 w-full flex flex-col items-center"
          >
            {/* Image */}
            <div className="relative w-full max-w-[380px] mx-auto">

              <div className="absolute -inset-2 bg-gradient-to-br from-blue-500/25 to-cyan-400/10 rounded-2xl rotate-2" />

              <div className="relative p-2 sm:p-3 rounded-2xl bg-[#1a2b47] border border-white/10 shadow-2xl">

                <img
                  src={BannerPng}
                  alt="Systel Computer Centre"
                  loading="lazy"
                  className="w-full h-auto max-h-[300px] object-contain rounded-xl"
                />

              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 w-full max-w-[380px] mt-4 sm:mt-5">

              {stats.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15,
                  }}
                  whileHover={{ y: -4 }}
                  className="min-w-0 bg-[#1a2b47] border border-white/10 rounded-lg p-2 sm:p-3 text-center hover:border-cyan-400/40 transition-all duration-300"
                >
                  <div className="text-cyan-400 text-sm sm:text-lg flex justify-center mb-1">
                    {item.icon}
                  </div>

                  <h3 className="text-xs sm:text-lg font-extrabold text-white">
                    {item.number}
                  </h3>

                  <p className="text-gray-400 text-[8px] sm:text-[10px] mt-1 leading-tight">
                    {item.label}
                  </p>
                </motion.div>
              ))}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Banner2;
