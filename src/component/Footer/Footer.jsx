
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
  { name: "Home", link: "#Home" },
  { name: "Courses", link: "#Courses" },
  { name: "About Us", link: "#About" },
  { name: "Our Team", link: "#Team" },
  { name: "Contact Us", link: "#Contact" },
];

const Footer = () => {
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
              Systel Computer Centre is dedicated to providing quality
              computer education and practical skills to help students
              build a successful future.
            </p>

            <p className="text-blue-300 font-semibold text-sm tracking-wider">
              LEARN • GROW • SUCCEED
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
              Our Courses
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
              Quick Links
              <div className="w-12 h-1 bg-blue-500 rounded-full mt-3"></div>
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.link}
                    className="text-gray-300 text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    › {item.name}
                  </a>
                </li>
              ))}

            </ul>

          </div>


          {/* Contact Section */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Get In Touch
              <div className="w-12 h-1 bg-blue-500 rounded-full mt-3"></div>
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-blue-400 text-lg mt-1 shrink-0" />
                <p className="text-gray-300 text-sm leading-6">
                  Shanti Nagar, Near Vanita School,
                  College Road, 425418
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
              Contact Us
            </a>

          </div>

        </div>


        {/* Divider */}
        <div className="border-t border-gray-700"></div>


        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-6 text-center">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Systel Computer Centre.
            All Rights Reserved.
          </p>

          <p className="text-gray-400 text-sm">
            Empowering Students Through Digital Education.
          </p>

        </div>

      </motion.div>

    </footer>
  );
};

export default Footer;
