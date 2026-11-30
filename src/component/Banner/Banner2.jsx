
import React from "react";
import BannerPng from "../../assets/banner.png";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";

const Banner2 = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      about: "About Us",
      title: "Systel Computer",
      centre: "Centre",

      para1: `Systel Computer Centre, Navapur, was established on
      19th August 1999 with a mission to promote computer
      literacy, especially among the Adivasi community.
      In 2000, the centre became affiliated with
      Yashwantrao Chavan Maharashtra Open University
      (YCMOU), Nashik. The following year, in 2001, we
      partnered with MKCL and introduced the MS-CIT course,
      one of the key tools in advancing digital education
      in remote areas of Nandurbar district.`,

      para2: `In the second phase of our journey, we focused on
      transforming IT-literate youth into job-ready and
      career-ready professionals through MKCL's KLiC Courses,
      KLiC Diploma, and YCMOU's online and offline courses.`,

      para3: `Since 1999, we have educated more than 15,000 learners,
      with hundreds of students successfully building careers
      in the IT sector. Our next goal is to expand our services
      further and provide comprehensive IT solutions to society.`,

      button: "Join Now",

      stats: [
        "Established",
        "Learners Educated",
        "Years of Excellence",
      ],
    },

    mr: {
      about: "आमच्याबद्दल",
      title: "सिस्टेल कॉम्प्युटर",
      centre: "सेंटर",

      para1: `सिस्टेल कॉम्प्युटर सेंटर, नवापूरची स्थापना १९ ऑगस्ट १९९९ रोजी करण्यात आली. विशेषतः आदिवासी समाजामध्ये संगणक साक्षरता वाढवणे हे आमचे मुख्य उद्दिष्ट होते. २००० मध्ये या सेंटरला यशवंतराव चव्हाण महाराष्ट्र मुक्त विद्यापीठ (YCMOU), नाशिक यांची संलग्नता मिळाली. त्यानंतर २००१ मध्ये आम्ही MKCL सोबत भागीदारी करून MS-CIT कोर्स सुरू केला. नंदुरबार जिल्ह्यातील दुर्गम भागात डिजिटल शिक्षणाचा प्रसार करण्यासाठी हा एक महत्त्वाचा टप्पा ठरला.`,

      para2: `आमच्या प्रवासाच्या दुसऱ्या टप्प्यात, MKCL चे KLiC कोर्सेस, KLiC डिप्लोमा तसेच YCMOU च्या ऑनलाइन आणि ऑफलाइन कोर्सेसच्या माध्यमातून तरुणांना नोकरी आणि करिअरसाठी सक्षम बनवण्यावर आम्ही भर दिला.`,

      para3: `१९९९ पासून आजपर्यंत आम्ही १५,००० हून अधिक विद्यार्थ्यांना शिक्षण दिले आहे. शेकडो विद्यार्थ्यांनी IT क्षेत्रात यशस्वी करिअर घडवले आहे. भविष्यात आमच्या सेवा अधिक विस्तृत करून समाजाला सर्वसमावेशक IT सुविधा उपलब्ध करून देणे हे आमचे पुढील ध्येय आहे.`,

      button: "आत्ताच प्रवेश घ्या",

      stats: [
        "स्थापना वर्ष",
        "शिक्षित विद्यार्थी",
        "उत्कृष्टतेची वर्षे",
      ],
    },
  };

  const text = content[language] || content.en;

  const stats = [
    { number: "1999", label: text.stats[0] },
    { number: "15,000+", label: text.stats[1] },
    { number: "25+", label: text.stats[2] },
  ];

  return (
    <section
      id="About"
      className="bg-[#101c35] text-white overflow-hidden"
    >
      <div className="container mx-auto px-5 py-16 md:py-24">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center"
          >

            <div className="space-y-5 text-center md:text-left">

              {/* Small Heading */}
              <p className="text-blue-400 font-semibold tracking-[3px] uppercase text-sm">
                {text.about}
              </p>

              {/* Main Heading */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                {text.title}
                <span className="block text-blue-400 mt-2">
                  {text.centre}
                </span>
              </h1>

              <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto md:mx-0"></div>

              {/* Description */}
              <p className="text-gray-300 text-sm md:text-base leading-7">
                {text.para1}
              </p>

              <p className="text-gray-300 text-sm md:text-base leading-7">
                {text.para2}
              </p>

              <p className="text-gray-300 text-sm md:text-base leading-7">
                {text.para3}
              </p>

              {/* Join Button */}
              <div className="pt-3">

                <a
                  href="https://wa.me/919923181557"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-blue-900/40 transition-all duration-300 hover:-translate-y-1"
                >
                  {text.button}
                  <span className="text-xl">→</span>
                </a>

              </div>

            </div>
          </motion.div>

          {/* About Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center justify-center"
          >

            <div className="relative w-full max-w-[480px]">

              {/* Decorative Background */}
              <div className="absolute -inset-3 bg-blue-500/20 rounded-3xl rotate-3"></div>

              <img
                src={BannerPng}
                alt="About Systel Computer Centre"
                loading="lazy"
                className="relative w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
              />

            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-3 w-full max-w-[480px] mt-8">

              {stats.map((item, index) => (

                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="bg-white/10 border border-white/10 rounded-xl p-3 text-center hover:bg-blue-600/20 transition-all duration-300"
                >

                  <h2 className="text-lg md:text-2xl font-bold text-blue-400">
                    {item.number}
                  </h2>

                  <p className="text-gray-300 text-[10px] md:text-xs mt-2">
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
