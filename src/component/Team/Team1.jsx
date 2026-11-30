
import React from "react";
import { motion } from "framer-motion";
import BannerPng1 from "../../assets/T11.png";
import BannerPng2 from "../../assets/T1.png";
import { useLanguage } from "../../context/LanguageContext";

// Reusable Team Member Component
const TeamMember = ({ name, description, image, imageRight = false }) => {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">

      {!imageRight && (
        <>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0 relative"
          >
            <div className="absolute inset-0 bg-blue-500 rounded-[100px] rotate-6 opacity-20"></div>

            <img
              src={image}
              alt={name}
              className="relative w-[280px] h-[330px] md:w-[300px] md:h-[350px]
              rounded-[100px] object-cover border-4 border-white
              shadow-2xl shadow-black/30"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-[500px] text-center md:text-left space-y-5"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {name}
            </h2>

            <div className="w-16 h-1 bg-blue-400 rounded-full mx-auto md:mx-0"></div>

            <p className="text-gray-300 text-base md:text-lg leading-8">
              {description}
            </p>
          </motion.div>
        </>
      )}

      {imageRight && (
        <>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-[500px] text-center md:text-left space-y-5"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {name}
            </h2>

            <div className="w-16 h-1 bg-blue-400 rounded-full mx-auto md:mx-0"></div>

            <p className="text-gray-300 text-base md:text-lg leading-8">
              {description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0 relative"
          >
            <div className="absolute inset-0 bg-blue-500 rounded-[100px] -rotate-6 opacity-20"></div>

            <img
              src={image}
              alt={name}
              className="relative w-[280px] h-[330px] md:w-[300px] md:h-[350px]
              rounded-[100px] object-cover border-4 border-white
              shadow-2xl shadow-black/30"
            />
          </motion.div>
        </>
      )}
    </div>
  );
};

// Main Team Section
const Banner = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      subtitle: "The People Behind Systel",
      heading: "Meet Our",
      highlight: "Team!",
      tagline: "Empowering through Computer Education since 1999.",
      members: [
        {
          name: "Satish R. Jadhav",
          description:
            "Founder of a reputable computer institute with a vision to make technology education accessible and practical. With years of experience in IT training and academic leadership, he has empowered hundreds of students with industry-relevant skills, fostering career growth and digital literacy in the community.",
        },
        {
          name: "Bhakti S. Jadhav",
          description:
            "Expert in marketing and business strategy with over a decade of experience. She has led multiple successful campaigns and mentoring initiatives, helping teams achieve growth and innovation in competitive markets.",
        },
      ],
    },

    mr: {
      subtitle: "सिस्टेलच्या यशामागील व्यक्तिमत्त्वे",
      heading: "आमच्या",
      highlight: "टीमला भेटा!",
      tagline: "१९९९ पासून संगणक शिक्षणाद्वारे विद्यार्थ्यांना सक्षम करत आहोत.",
      members: [
        {
          name: "Satish R. Jadhav",
          description:
            "संगणक शिक्षण सर्वांसाठी सुलभ आणि उपयुक्त व्हावे या उद्देशाने त्यांनी या प्रतिष्ठित संगणक संस्थेची स्थापना केली. आयटी प्रशिक्षण आणि शैक्षणिक नेतृत्वातील अनेक वर्षांच्या अनुभवातून त्यांनी शेकडो विद्यार्थ्यांना उद्योगक्षेत्रासाठी आवश्यक कौशल्ये दिली आहेत. तसेच विद्यार्थ्यांच्या करिअर विकासात आणि डिजिटल साक्षरतेत मोलाचे योगदान दिले आहे.",
        },
        {
          name: "Bhakti S. Jadhav",
          description:
            "मार्केटिंग आणि व्यवसाय धोरण क्षेत्रातील तज्ज्ञ असून त्यांना दहा वर्षांहून अधिक अनुभव आहे. त्यांनी अनेक यशस्वी मार्केटिंग मोहिमा आणि मार्गदर्शन उपक्रमांचे नेतृत्व केले आहे. त्यांच्या प्रयत्नांमुळे टीमला प्रगती आणि नाविन्यपूर्ण कल्पना राबविण्यास मदत झाली आहे.",
        },
      ],
    },
  };

  const currentLanguage = language === "mr" ? "mr" : "en";
  const text = content[currentLanguage];

  return (
    <section
      id="Team"
      className="bg-gradient-to-br from-[#101c35] via-[#172b4d] to-[#101c35] overflow-hidden py-12"
    >
      {/* Section Heading */}
      <div className="text-center px-4 mb-6">

        <p className="text-blue-400 text-sm font-semibold tracking-[3px] uppercase mb-3">
          {text.subtitle}
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-white">
          {text.heading}{" "}
          <span className="text-blue-400">{text.highlight}</span>
        </h1>

        <p className="text-gray-300 text-base md:text-lg mt-4">
          {text.tagline}
        </p>

        <div className="w-20 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>
      </div>

      {/* Person 1 */}
      <TeamMember
        name={text.members[0].name}
        description={text.members[0].description}
        image={BannerPng1}
        imageRight={false}
      />

      {/* Person 2 */}
      <TeamMember
        name={text.members[1].name}
        description={text.members[1].description}
        image={BannerPng2}
        imageRight={true}
      />
    </section>
  );
};

export default Banner;
