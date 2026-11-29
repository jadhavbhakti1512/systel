
import React from "react";
import { motion } from "framer-motion";
import BannerPng1 from "../../assets/T11.png";
import BannerPng2 from "../../assets/T1.png";

// Reusable Team Member Component
const TeamMember = ({ name, description, image, imageRight = false }) => {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">

      {/* Image Left */}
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

          {/* Text Right */}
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

      {/* Image Right */}
      {imageRight && (
        <>
          {/* Text Left */}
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

          {/* Image Right */}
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
  return (
    <section
      id="Team"
      className="bg-gradient-to-br from-[#101c35] via-[#172b4d] to-[#101c35] overflow-hidden py-12"
    >

      {/* Section Heading */}
      <div className="text-center px-4 mb-6">

        <p className="text-blue-400 text-sm font-semibold tracking-[3px] uppercase mb-3">
          The People Behind Systel
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Meet Our <span className="text-blue-400">Team!</span>
        </h1>

        <p className="text-gray-300 text-base md:text-lg mt-4">
          Empowering through Computer Education since 1999.
        </p>

        <div className="w-20 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>

      </div>

      {/* Person 1 */}
      <TeamMember
        name="Satish R. Jadhav"
        description="Founder of a reputable computer institute with a vision to make technology education accessible and practical. With years of experience in IT training and academic leadership, he has empowered hundreds of students with industry-relevant skills, fostering career growth and digital literacy in the community."
        image={BannerPng1}
        imageRight={false}
      />

      {/* Person 2 */}
      <TeamMember
        name="Bhakti S. Jadhav"
        description="Expert in marketing and business strategy with over a decade of experience. She has led multiple successful campaigns and mentoring initiatives, helping teams achieve growth and innovation in competitive markets."
        image={BannerPng2}
        imageRight={true}
      />

    </section>
  );
};

export default Banner;
