
import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext.jsx";
const AddressSection = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      address: "Shanti Nagar, Near Vanita School, College Road, 425418",
    },
    mr: {
      address: "शांती नगर, वनिता स्कूल जवळ, कॉलेज रोड, ४२५४१८",
    },
  };

  const text = content[language] || content.en;

  return (
    <section
      id="Contact"
      className="bg-[#101c35] text-white py-12"
    >
      <div className="container mx-auto px-4 flex flex-col items-center text-center">

        {/* Address Details */}
        <div className="space-y-3 text-gray-300 text-sm md:text-base">

          <h3 className="text-lg md:text-xl font-bold text-white">
            Systel Computer Centre
          </h3>

          <p className="flex items-center justify-center gap-2">
            <FaMapMarkerAlt className="text-blue-400 shrink-0" />
            {text.address}
          </p>

          <p className="flex items-center justify-center gap-2">
            <FaPhoneAlt className="text-blue-400 shrink-0" />
            <a
              href="tel:+919923181557"
              className="hover:text-blue-400"
            >
              +91 99231 81557
            </a>
          </p>

          <p className="flex items-center justify-center gap-2">
            <FaEnvelope className="text-blue-400 shrink-0" />
            <a
              href="mailto:31210099@mkcl.org"
              className="hover:text-blue-400"
            >
              31210099@mkcl.org
            </a>
          </p>

        </div>

        {/* Google Map */}
        <div className="w-full max-w-2xl h-[250px] mt-7 rounded-xl overflow-hidden shadow-lg border border-white/10">

          <iframe
            title="Systel Computer Centre"
            src="https://maps.google.com/maps?q=Systel%20Computer%20Centre%2C%20Mangaldas%20Park%2C%20Near%20State%20Bank%2C%20College%20Road%2C%20Navapur%2C%20Maharashtra%20425418&z=17&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

        </div>

      </div>
    </section>
  );
};

export default AddressSection;
