
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaPaperPlane,
  FaUser,
  FaEnvelope,
  FaCommentDots,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

export default function Contact() {
  const { language } = useLanguage();
  const isMarathi = language === "mr" || language === "Marathi";

  const content = {
    en: {
      subtitle: "GET IN TOUCH",
      heading: "Let's Start a",
      headingHighlight: "Conversation",
      description: "Have a question? We'd love to hear from you!",
      name: "Your Name",
      namePlaceholder: "Enter your name",
      email: "Your Email",
      emailPlaceholder: "Enter your email",
      message: "Your Message",
      messagePlaceholder: "Write your message...",
      sending: "Sending...",
      button: "Send Message",
      success: "Message sent successfully!",
      error: "Failed to send message. Please try again.",
    },
    mr: {
      subtitle: "आमच्याशी संपर्क साधा",
      heading: "चला करूया",
      headingHighlight: "संवाद",
      description: "तुम्हाला काही प्रश्न आहेत का? आम्हाला नक्की कळवा!",
      name: "तुमचे नाव",
      namePlaceholder: "तुमचे नाव लिहा",
      email: "तुमचा ईमेल",
      emailPlaceholder: "तुमचा ईमेल लिहा",
      message: "तुमचा संदेश",
      messagePlaceholder: "तुमचा संदेश लिहा...",
      sending: "पाठवत आहे...",
      button: "संदेश पाठवा",
      success: "तुमचा संदेश यशस्वीरित्या पाठवला!",
      error: "संदेश पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा.",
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
    setStatus("sending");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  const inputStyle =
    "w-full bg-[#101c35] border border-white/10 rounded-lg py-2.5 pl-10 pr-3 text-white text-sm placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10 hover:border-white/20";

  return (
    <section
      id="ContactForm"
      className="relative bg-[#101c35] text-white py-14 md:py-16 px-4 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-cyan-400 font-bold tracking-[3px] uppercase text-xs sm:text-sm mb-3">
            {text.subtitle}
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            {text.heading}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              {text.headingHighlight}
            </span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mt-3">
            {text.description}
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Compact Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-md mx-auto relative"
        >
          {/* Card Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 rounded-3xl blur-xl" />

          <div className="relative bg-[#172944]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl">

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="block text-gray-200 font-semibold text-xs sm:text-sm mb-1.5">
                  {text.name}
                </label>

                <div className="relative">
                  <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />

                  <input
                    type="text"
                    name="name"
                    placeholder={text.namePlaceholder}
                    value={form.name}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-200 font-semibold text-xs sm:text-sm mb-1.5">
                  {text.email}
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />

                  <input
                    type="email"
                    name="email"
                    placeholder={text.emailPlaceholder}
                    value={form.email}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-200 font-semibold text-xs sm:text-sm mb-1.5">
                  {text.message}
                </label>

                <div className="relative">
                  <FaCommentDots className="absolute left-3.5 top-3 text-gray-500 text-xs" />

                  <textarea
                    name="message"
                    placeholder={text.messagePlaceholder}
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={3}
                    className={`${inputStyle} resize-none pt-2.5`}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg text-sm shadow-lg shadow-blue-900/30 transition-all duration-300"
              >
                {status === "sending" ? text.sending : text.button}

                <FaPaperPlane className="text-xs" />
              </motion.button>

              {/* Success Message */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 text-green-400 text-xs sm:text-sm bg-green-500/10 border border-green-500/20 rounded-lg p-2.5"
                  role="status"
                  aria-live="polite"
                >
                  <FaCheckCircle />
                  {text.success}
                </motion.div>
              )}

              {/* Error Message */}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 text-red-400 text-xs sm:text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-2.5"
                  role="alert"
                >
                  <FaExclamationCircle />
                  {text.error}
                </motion.div>
              )}

            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
