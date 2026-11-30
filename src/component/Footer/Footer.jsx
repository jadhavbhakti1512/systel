
import React from "react";
import {
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { TbWorldWww } from "react-icons/tb";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";

const Footer = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const text = {
    en: {
      description:
        "Systel Computer Centre is dedicated to providing quality computer education and practical skills to help students build a successful future.",
      tagline: "LEARN • GROW • SUCCEED",
      courses: "Our Courses",
      quickLinks: "Quick Links",
      contact: "Get In Touch",
      contactButton: "Contact Us",
      links: ["Home", "Courses", "About Us", "Our Team", "Contact Us"],
      address: "Shanti Nagar, Near Vanita School, College Road, 425418",
      copyright: "All Rights Reserved.",
      bottom: "Empowering Students Through Digital Education.",
    },
    mr: {
      description:
        "सिस्टेल कॉम्प्युटर सेंटरमध्ये विद्यार्थ्यांना उत्तम संगणक शिक्षण आणि व्यावहारिक कौशल्ये दिली जातात, ज्यामुळे त्यांना उज्ज्वल भविष्य घडवता येते.",
      tagline: "शिका • प्रगती करा • यशस्वी व्हा",
      courses: "आमचे अभ्यासक्रम",
      quickLinks: "महत्त्वाचे दुवे",
      contact: "संपर्क साधा",
      contactButton: "आमच्याशी संपर्क साधा",
      links: ["मुख्यपृष्ठ", "अभ्यासक्रम", "आमच्याबद्दल", "आमची टीम", "संपर्क"],
      address: "शांती नगर, वनिता स्कूलजवळ, कॉलेज रोड, 425418",
      copyright: "सर्व हक्क राखीव.",
      bottom: "डिजिटल शिक्षणाद्वारे विद्यार्थ्यांना सक्षम बनवत आहोत.",
    },
  };

  const t = isMarathi ? text.mr : text.en;

  const courses = [
    "MS-CIT",
    "KLiC Diploma",
    "Digital Marketing",
    "Tally",
    "Advanced Excel",
    "C Programming",
    "Graphic Designing",
    "Python Programming",
    "Video Editing",
    "Web Designing",
    "Computer Typing",
  ];

  const quickLinks = [
    { link: "#Home" },
    { link: "#Courses" },
    { link: "#About" },
    { link: "#Team" },
    { link: "#Contact" },
  ];

  return (
    <footer className="bg-[#101c35] text-white pt-16 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="container mx-auto px-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">

          {/* Brand Section */}
          <div className="space-y-5">
            <h2 className="text-3xl font-bold tracking-wide">
              <span className="text-blue-400">SYSTEL</span>
              <span className="text-white"> COMPUTER</span>
            </h2>

            <p className="text-gray-300 text-sm leading-7">
              {t.description}
            </p>

            <p className="text-blue-300 font-semibold text-sm tracking-wider">
              {t.tagline}
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://wa.me/919923181557"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl hover:bg-green-500 hover:text-white transition-all duration-300"
              >
                <FaWhatsapp />
              </a>

              <a
                href="https://www.instagram.com/systelskr.satish?igsh=MXZ4djhlazd1dWNxOQ=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl hover:bg-pink-500 hover:text-white transition-all duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="https://youtube.com/@rksystelcomputer7314?si=JhKXVuLrlqiZNKk_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl hover:bg-red-600 hover:text-white transition-all duration-300"
              >
                <FaYoutube />
              </a>

              <a
                href="https://systel.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl hover:bg-blue-500 hover:text-white transition-all duration-300"
              >
                <TbWorldWww />
              </a>
            </div>
          </div>

          {/* Courses Section */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              {t.courses}
              <div className="w-12 h-1 bg-blue-500 rounded-full mt-3"></div>
            </h3>

            <ul className="grid grid-cols-2 gap-x-3 gap-y-3">
              {courses.map((course, index) => (
                <li key={index}>
                  <a
                    href="#Courses"
                    className="text-gray-300 text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    › {course}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              {t.quickLinks}
              <div className="w-12 h-1 bg-blue-500 rounded-full mt-3"></div>
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.link}
                    className="text-gray-300 text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    › {t.links[index]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              {t.contact}
              <div className="w-12 h-1 bg-blue-500 rounded-full mt-3"></div>
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-blue-400 text-lg mt-1 shrink-0" />
                <p className="text-gray-300 text-sm leading-6">
                  {t.address}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-blue-400 text-lg shrink-0" />
                <a
                  href="tel:+919923181557"
                  className="text-gray-300 text-sm hover:text-blue-400 transition"
                >
                  +91 99231 81557
                </a>
              </div>

              <div className="flex items-start gap-3">
                <FaEnvelope className="text-blue-400 text-lg mt-1 shrink-0" />
                <a
                  href="mailto:31210099@mkcl.org"
                  className="text-gray-300 text-sm hover:text-blue-400 transition break-all"
                >
                  31210099@mkcl.org
                </a>
              </div>
            </div>

            <a
              href="#Contact"
              className="inline-block mt-7 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-blue-900/30"
            >
              {t.contactButton}
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Systel Computer Centre.{" "}
            {t.copyright}
          </p>

          <p className="text-gray-400 text-sm">
            {t.bottom}
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
