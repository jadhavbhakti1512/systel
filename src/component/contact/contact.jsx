
import { useState } from "react";
import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

export default function Contact() {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const content = {
    en: {
      subtitle: "Get In Touch",
      heading: "Contact",
      headingHighlight: "Us",
      description: "Have a question? We'd love to hear from you!",
      name: "Your Name",
      namePlaceholder: "Enter your name",
      email: "Your Email",
      emailPlaceholder: "Enter your email",
      message: "Your Message",
      messagePlaceholder: "Write your message...",
      sending: "Sending...",
      button: "Send Message",
      success: "✓ Message sent successfully!",
      error: "✕ Failed to send message. Please try again.",
    },
    mr: {
      subtitle: "आमच्याशी संपर्क साधा",
      heading: "आमच्याशी",
      headingHighlight: "संपर्क",
      description: "तुम्हाला काही प्रश्न आहेत का? आम्हाला नक्की कळवा!",
      name: "तुमचे नाव",
      namePlaceholder: "तुमचे नाव लिहा",
      email: "तुमचा ईमेल",
      emailPlaceholder: "तुमचा ईमेल लिहा",
      message: "तुमचा संदेश",
      messagePlaceholder: "तुमचा संदेश लिहा...",
      sending: "पाठवत आहे...",
      button: "संदेश पाठवा",
      success: "✓ तुमचा संदेश यशस्वीरित्या पाठवला!",
      error: "✕ संदेश पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा.",
    },
  };

  const text = isMarathi ? content.mr : content.en;

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section
      id="ContactForm"
      className="bg-[#101c35] py-12 md:py-14 px-4"
    >
      <div className="container mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-7"
        >
          <p className="text-blue-400 font-semibold tracking-[3px] uppercase text-xs mb-2">
            {text.subtitle}
          </p>

          <h2 className="text-3xl font-bold text-white">
            {text.heading}{" "}
            <span className="text-blue-400">
              {text.headingHighlight}
            </span>
          </h2>

          <p className="text-gray-300 text-sm mt-3">
            {text.description}
          </p>

          <div className="w-14 h-1 bg-blue-500 rounded-full mx-auto mt-4"></div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto bg-white rounded-xl p-5 md:p-7 shadow-xl"
        >
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div>
              <label className="block text-gray-700 font-semibold text-sm mb-1.5">
                {text.name}
              </label>

              <input
                type="text"
                name="name"
                placeholder={text.namePlaceholder}
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 bg-gray-50 px-4 py-2.5 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold text-sm mb-1.5">
                {text.email}
              </label>

              <input
                type="email"
                name="email"
                placeholder={text.emailPlaceholder}
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 bg-gray-50 px-4 py-2.5 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 font-semibold text-sm mb-1.5">
                {text.message}
              </label>

              <textarea
                name="message"
                placeholder={text.messagePlaceholder}
                value={form.message}
                onChange={handleChange}
                required
                rows={3}
                className="w-full border border-gray-200 bg-gray-50 px-4 py-2.5 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={status === "Sending..."}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg text-sm transition-all duration-300"
            >
              <FaPaperPlane />
              {status === "Sending..." ? text.sending : text.button}
            </button>

            {/* Status */}
            {status === "success" && (
              <p className="text-center text-green-600 text-sm">
                {text.success}
              </p>
            )}

            {status === "error" && (
              <p className="text-center text-red-600 text-sm">
                {text.error}
              </p>
            )}

          </form>
        </motion.div>

      </div>
    </section>
  );
}
