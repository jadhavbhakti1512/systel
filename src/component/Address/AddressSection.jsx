
import React from "react";

const AddressSection = () => {
  return (
    <div className="py-20 bg-[#f9f9f9]">
      <div className="container mx-auto flex flex-col items-center gap-8 text-lg px-4">

        {/* ADDRESS - CENTER */}
        <div className="space-y-2 text-center">
          <a href="#Home" className="font-bold text-2xl">
            Systel Computer Centre
          </a>

          <p>
            📍 Shanti Nagar, Near Vanita School,
            College Road, 425418
          </p>

          <p>✉️ 31210099@mkcl.org</p>

          <p>📞 9923181557</p>
        </div>

        {/* GOOGLE MAP - CENTER */}
        <div className="w-full max-w-3xl h-[350px] rounded-xl overflow-hidden shadow-md mx-auto">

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
    </div>
  );
};

export default AddressSection;
