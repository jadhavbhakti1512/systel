
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaUser,
  FaGraduationCap,
  FaPhoneAlt,
  FaWhatsapp,
  FaRedo,
} from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

const Chatbot = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr" || language === "Marathi";

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const content = {
    en: {
      title: "Systel Assistant",
      online: "Online | Ready to help",
      welcome:
        "Hello! 👋 Welcome to Systel Computer Centre. I'm your virtual assistant. Ask me anything about our courses, admissions or institute.",
      placeholder: "Type your question...",
      send: "Send",
      typing: "Typing...",
      quickTitle: "Frequently Asked Questions",
      quickQuestions: [
        "Which courses are available?",
        "What is MS-CIT?",
        "How can I take admission?",
        "Where is Systel located?",
      ],
      restart: "Restart Chat",
      powered: "Powered by Systel Computer Centre",

      answers: {
        greeting:
          "Hello! 👋 Welcome to Systel Computer Centre, Navapur. How can I help you today?",

        courses:
          "🎓 Systel Computer Centre offers various computer education courses:\n\n1. MS-CIT\n2. KLiC Diploma\n3. Digital Marketing\n4. Tally\n5. Advanced Excel\n6. C Programming\n7. Graphic Designing\n8. Python Programming\n9. Video Editing\n10. Web Designing\n11. Computer Typing\n\nVisit our Courses section to explore the available programs!",

        mscit:
          "💻 MS-CIT (Maharashtra State Certificate in Information Technology) is a computer literacy course.\n\nIt helps learners develop essential computer and digital skills.\n\nFor current batches, fees, eligibility and admission details, please contact Systel Computer Centre.",

        klic:
          "🎓 KLiC courses are skill-oriented courses offered through MKCL.\n\nSystel offers KLiC Diploma and other selected programs. Contact our institute to know the currently available courses and admission details.",

        tally:
          "📊 Tally is a computer-based accounting course that helps learners understand practical accounting and business-related computer work.\n\nFor course duration, fees and batch details, please contact our centre.",

        excel:
          "📈 Advanced Excel helps learners work with spreadsheets, formulas, functions, data organization and reports.\n\nYou can contact Systel for current batch and course details.",

        programming:
          "💻 We offer programming-related courses such as C Programming and Python Programming.\n\nThese courses help learners understand programming concepts and develop coding skills.\n\nContact us for the current syllabus and batch details.",

        designing:
          "🎨 We offer Graphic Designing and Web Designing courses.\n\nThese courses introduce learners to creative design and website development skills.\n\nContact us for course details and availability.",

        digital:
          "📱 Digital Marketing is one of the programs listed at Systel Computer Centre.\n\nFor syllabus, duration, fees and upcoming batches, please contact our institute.",

        video:
          "🎬 Video Editing is one of the courses listed at Systel Computer Centre.\n\nContact us to know more about the syllabus, practical training and current batches.",

        typing:
          "⌨️ Computer Typing is one of the programs offered at Systel.\n\nFor details about available languages, typing practice and batches, please contact our centre.",

        admission:
          "😊 We are happy that you are interested in joining Systel!\n\nTo take admission:\n\n1. Visit our institute.\n2. Ask our team about available courses.\n3. Get course guidance and fee details.\n4. Complete the admission process with our team.\n\n📞 Call: +91 99231 81557",

        fees:
          "Course fees depend on the selected program.\n\nFor accurate and updated fee details, please contact our institute directly.\n\n📞 +91 99231 81557",

        duration:
          "Course duration varies depending on the selected course and batch.\n\nPlease contact our institute for the exact duration and current schedule.",

        eligibility:
          "Eligibility requirements may differ from course to course.\n\nPlease share which course you are interested in, or contact our team for accurate eligibility information.",

        batches:
          "For current batch timings, starting dates and available seats, please contact Systel Computer Centre directly.\n\n📞 +91 99231 81557",

        certificate:
          "Certificate details depend on the selected course and its examination or certification process.\n\nPlease contact our team for course-specific certificate information.",

        online:
          "Systel has been associated with YCMOU and has offered online and offline learning opportunities.\n\nFor currently available online or offline courses, please contact our institute.",

        practical:
          "Practical computer learning is an important part of developing digital skills.\n\nFor details about practical sessions and course structure, please contact our centre.",

        ycmou:
          "🎓 Systel Computer Centre has been associated with YCMOU since 2000.\n\nFor current YCMOU course availability and admission information, please contact our institute.",

        mkcl:
          "Systel has been associated with MKCL and started offering MS-CIT in 2001.\n\nWe also offer selected MKCL-related learning programs. Contact us for current details.",

        about:
          "🏫 Systel Computer Centre is a computer education institute located in Navapur, Maharashtra.\n\nEstablished on 19 August 1999, our mission is to make computer education accessible and practical for everyone, especially the Adivasi community.",

        history:
          "📖 A little about our journey:\n\n• Established on 19 August 1999.\n• Associated with YCMOU since 2000.\n• Started the MS-CIT course in 2001 through MKCL.\n• More than 15,000 learners have been associated with our institute.\n\nWe continue working towards computer literacy and digital education.",

        students:
          "🎓 Systel Computer Centre has helped 15,000+ learners develop computer and digital skills since its establishment.\n\nWe are proud to contribute to computer education in our community!",

        mission:
          "Our mission is to make computer education accessible, practical and useful for everyone, especially the Adivasi community.\n\nWe believe digital skills can create better learning and career opportunities.",

        location:
          "📍 Systel Computer Centre\n\nShanti Nagar, Near Vanita School, College Road, Navapur, Maharashtra - 425418.\n\nWe look forward to welcoming you!",

        contact:
          "You can contact Systel Computer Centre through:\n\n📞 Phone: +91 99231 81557\n📧 Email: 31210099@mkcl.org\n\nYou can also connect with us on WhatsApp!",

        whatsapp:
          "💬 You can chat directly with our team on WhatsApp using the WhatsApp button below.\n\nWe will be happy to help you!",

        directions:
          "📍 Our centre is located at Shanti Nagar, Near Vanita School, College Road, Navapur, Maharashtra - 425418.\n\nYou can use Google Maps to navigate to Systel Computer Centre.",

        greeting:
          "Hello! 👋 Welcome to Systel Computer Centre. Ask me about courses, fees, admission, MS-CIT or anything related to our institute.",

        thanks:
          "You're most welcome! 😊 Thank you for connecting with Systel Computer Centre.",

        help:
          "I can help you with information about:\n\n🎓 Courses and programs\n💻 MS-CIT and KLiC\n📝 Admission process\n💰 Course fees\n⏰ Course duration and batches\n📜 Certificates\n🏫 About Systel\n📍 Location and contact\n\nWhat would you like to know?",

        fallback:
          "I'm sorry, I couldn't understand your question completely. 😊\n\nYou can ask me about:\n\n• Courses\n• MS-CIT / KLiC\n• Admission and fees\n• Course duration\n• Certificates\n• Institute location\n• Contact details\n\nFor any specific information, you can contact our team at +91 99231 81557.",
      },
    },

    mr: {
      title: "सिस्टेल सहाय्यक",
      online: "ऑनलाइन | मदतीसाठी तयार",
      welcome:
        "नमस्कार! 👋 सिस्टेल कॉम्प्युटर सेंटरमध्ये आपले स्वागत आहे. कोर्सेस, प्रवेश किंवा संस्थेबद्दल काहीही प्रश्न विचारा. मी आपली मदत करण्याचा प्रयत्न करेन.",
      placeholder: "आपला प्रश्न येथे लिहा...",
      send: "पाठवा",
      typing: "उत्तर तयार होत आहे...",
      quickTitle: "महत्त्वाचे प्रश्न",
      quickQuestions: [
        "कोणते कोर्स उपलब्ध आहेत?",
        "MS-CIT म्हणजे काय?",
        "प्रवेश कसा घ्यायचा?",
        "सिस्टेल कुठे आहे?",
      ],
      restart: "पुन्हा सुरू करा",
      powered: "Systel Computer Centre",

      answers: {
        greeting:
          "नमस्कार! 👋 सिस्टेल कॉम्प्युटर सेंटर, नवापूर येथे आपले स्वागत आहे. मी आपली कशी मदत करू शकतो?",

        courses:
          "🎓 सिस्टेल कॉम्प्युटर सेंटरमध्ये विविध संगणक अभ्यासक्रम उपलब्ध आहेत:\n\n1. MS-CIT\n2. KLiC Diploma\n3. Digital Marketing\n4. Tally\n5. Advanced Excel\n6. C Programming\n7. Graphic Designing\n8. Python Programming\n9. Video Editing\n10. Web Designing\n11. Computer Typing\n\nअधिक माहितीसाठी वेबसाइटवरील Courses विभाग पहा!",

        mscit:
          "💻 MS-CIT (Maharashtra State Certificate in Information Technology) हा संगणक साक्षरतेसाठी महत्त्वाचा अभ्यासक्रम आहे.\n\nयामध्ये विद्यार्थ्यांना आवश्यक संगणक आणि डिजिटल कौशल्ये शिकण्यास मदत होते.\n\nसध्याच्या बॅच, फी आणि प्रवेश माहितीसाठी आमच्याशी संपर्क साधा.",

        klic:
          "🎓 KLiC हे MKCL मार्फत उपलब्ध असलेले कौशल्याधारित अभ्यासक्रम आहेत.\n\nसिस्टेलमध्ये KLiC Diploma आणि निवडक अभ्यासक्रम उपलब्ध आहेत. सध्या उपलब्ध असलेल्या कोर्सेससाठी आमच्याशी संपर्क साधा.",

        tally:
          "📊 Tally हा अकाउंटिंग आणि व्यवसायाशी संबंधित संगणकीय कामासाठी उपयुक्त अभ्यासक्रम आहे.\n\nकोर्सचा कालावधी, फी आणि बॅचच्या माहितीसाठी संस्थेशी संपर्क साधा.",

        excel:
          "📈 Advanced Excel मध्ये Spreadsheet, Formulas, Functions, Data Organization आणि Reports यांसारख्या गोष्टी शिकता येतात.\n\nसध्याच्या बॅचच्या माहितीसाठी आमच्याशी संपर्क साधा.",

        programming:
          "💻 सिस्टेलमध्ये C Programming आणि Python Programming यांसारखे अभ्यासक्रम उपलब्ध आहेत.\n\nया कोर्समधून विद्यार्थ्यांना Programming Concepts आणि Coding Skills शिकण्यास मदत होते.\n\nअधिक माहितीसाठी संपर्क साधा.",

        designing:
          "🎨 सिस्टेलमध्ये Graphic Designing आणि Web Designing हे अभ्यासक्रम उपलब्ध आहेत.\n\nयामध्ये Creative Design आणि Website Development संबंधित कौशल्यांची ओळख करून दिली जाते.\n\nअधिक माहितीसाठी आमच्याशी संपर्क साधा.",

        digital:
          "📱 Digital Marketing हा सिस्टेलमध्ये उपलब्ध असलेल्या अभ्यासक्रमांपैकी एक आहे.\n\nअभ्यासक्रम, कालावधी, फी आणि बॅचच्या माहितीसाठी संस्थेशी संपर्क साधा.",

        video:
          "🎬 Video Editing हा सिस्टेलमध्ये उपलब्ध असलेल्या अभ्यासक्रमांपैकी एक आहे.\n\nअभ्यासक्रम आणि सध्याच्या बॅचच्या माहितीसाठी आमच्याशी संपर्क साधा.",

        typing:
          "⌨️ Computer Typing हा सिस्टेलमध्ये उपलब्ध असलेला अभ्यासक्रम आहे.\n\nTyping Practice आणि उपलब्ध बॅचच्या माहितीसाठी आमच्या संस्थेशी संपर्क साधा.",

        admission:
          "😊 सिस्टेलमध्ये प्रवेश घेण्यासाठी इच्छुक आहात, हे ऐकून आनंद झाला!\n\nप्रवेश घेण्यासाठी:\n\n1. आमच्या संस्थेला प्रत्यक्ष भेट द्या.\n2. उपलब्ध कोर्सेसची माहिती घ्या.\n3. कोर्स आणि फीबद्दल मार्गदर्शन घ्या.\n4. आमच्या टीमसोबत प्रवेश प्रक्रिया पूर्ण करा.\n\n📞 फोन: +91 99231 81557",

        fees:
          "प्रत्येक कोर्सची फी वेगवेगळी असते.\n\nअचूक आणि अद्ययावत फी माहितीसाठी कृपया संस्थेशी थेट संपर्क साधा.\n\n📞 +91 99231 81557",

        duration:
          "प्रत्येक कोर्सचा कालावधी वेगवेगळा असतो.\n\nअचूक कालावधी आणि सध्याच्या बॅचच्या वेळापत्रकासाठी संस्थेशी संपर्क साधा.",

        eligibility:
          "प्रत्येक कोर्ससाठी पात्रतेचे निकष वेगवेगळे असू शकतात.\n\nआपल्याला कोणत्या कोर्समध्ये प्रवेश घ्यायचा आहे ते सांगा किंवा पात्रतेच्या माहितीसाठी आमच्याशी संपर्क साधा.",

        batches:
          "सध्याच्या बॅचच्या वेळा, सुरुवातीची तारीख आणि उपलब्ध जागांसाठी कृपया सिस्टेल कॉम्प्युटर सेंटरशी संपर्क साधा.\n\n📞 +91 99231 81557",

        certificate:
          "प्रमाणपत्राची माहिती निवडलेल्या कोर्स आणि त्याच्या परीक्षा किंवा प्रमाणपत्र प्रक्रियेवर अवलंबून असते.\n\nअधिक माहितीसाठी आमच्या टीमशी संपर्क साधा.",

        online:
          "सिस्टेलचा YCMOU सोबत संबंध असून ऑनलाइन आणि ऑफलाइन शिक्षणाच्या संधी उपलब्ध करून देण्यात आल्या आहेत.\n\nसध्या उपलब्ध असलेल्या कोर्सेससाठी आमच्याशी संपर्क साधा.",

        practical:
          "संगणक शिक्षणामध्ये प्रात्यक्षिक सरावाला महत्त्व आहे.\n\nप्रात्यक्षिक सत्र आणि अभ्यासक्रमाच्या माहितीसाठी आमच्या संस्थेशी संपर्क साधा.",

        ycmou:
          "🎓 सिस्टेल कॉम्प्युटर सेंटरचा YCMOU सोबत २००० पासून संबंध आहे.\n\nसध्या उपलब्ध असलेल्या YCMOU अभ्यासक्रम आणि प्रवेश माहितीसाठी आमच्याशी संपर्क साधा.",

        mkcl:
          "सिस्टेलचा MKCL सोबत संबंध असून २००१ मध्ये MS-CIT अभ्यासक्रम सुरू करण्यात आला.\n\nसध्या उपलब्ध असलेल्या MKCL अभ्यासक्रमांसाठी संस्थेशी संपर्क साधा.",

        about:
          "🏫 सिस्टेल कॉम्प्युटर सेंटर ही नवापूर, महाराष्ट्र येथील संगणक शिक्षण संस्था आहे.\n\n१९ ऑगस्ट १९९९ रोजी संस्थेची स्थापना झाली. विशेषतः आदिवासी समाजासह सर्वांसाठी संगणक शिक्षण सुलभ आणि उपयुक्त करणे हे आमचे ध्येय आहे.",

        history:
          "📖 सिस्टेलचा आतापर्यंतचा प्रवास:\n\n• स्थापना: १९ ऑगस्ट १९९९.\n• YCMOU सोबत संबंध: २००० पासून.\n• MKCL मार्फत MS-CIT अभ्यासक्रमाची सुरुवात: २००१.\n• आतापर्यंत १५,००० हून अधिक विद्यार्थी.\n\nसंगणक साक्षरता आणि डिजिटल शिक्षणासाठी आम्ही सातत्याने कार्यरत आहोत.",

        students:
          "🎓 सिस्टेल कॉम्प्युटर सेंटरच्या माध्यमातून आतापर्यंत १५,००० हून अधिक विद्यार्थ्यांनी संगणक आणि डिजिटल कौशल्ये आत्मसात केली आहेत.\n\nविद्यार्थ्यांच्या प्रगतीत योगदान देण्याचा आम्हाला अभिमान आहे!",

        mission:
          "सर्वांसाठी, विशेषतः आदिवासी समाजासाठी संगणक शिक्षण सुलभ, उपयुक्त आणि प्रात्यक्षिक स्वरूपात उपलब्ध करून देणे हे आमचे ध्येय आहे.\n\nडिजिटल कौशल्यांमुळे शिक्षण आणि करिअरच्या अधिक संधी निर्माण होऊ शकतात.",

        location:
          "📍 सिस्टेल कॉम्प्युटर सेंटर\n\nशांती नगर, वनिता स्कूलजवळ, कॉलेज रोड, नवापूर, महाराष्ट्र - 425418.\n\nआपल्या भेटीची आम्हाला प्रतीक्षा आहे!",

        contact:
          "आपण आमच्याशी खालील माध्यमातून संपर्क साधू शकता:\n\n📞 फोन: +91 99231 81557\n📧 ईमेल: 31210099@mkcl.org\n\nआपण WhatsApp वरही संपर्क साधू शकता!",

        whatsapp:
          "💬 खाली दिलेल्या WhatsApp बटणावर क्लिक करून आमच्या टीमशी थेट संपर्क साधा.\n\nआम्हाला आपली मदत करायला नक्की आवडेल!",

        directions:
          "📍 आमचा पत्ता:\nशांती नगर, वनिता स्कूलजवळ, कॉलेज रोड, नवापूर, महाराष्ट्र - 425418.\n\nSystel Computer Centre पर्यंत पोहोचण्यासाठी Google Maps वापरू शकता.",

        greeting:
          "नमस्कार! 👋 सिस्टेल कॉम्प्युटर सेंटरमध्ये आपले स्वागत आहे. कोर्सेस, फी, प्रवेश, MS-CIT किंवा संस्थेबद्दल काहीही विचारा.",

        thanks:
          "आपले मनःपूर्वक स्वागत आहे! 😊 सिस्टेल कॉम्प्युटर सेंटरशी संपर्क साधल्याबद्दल धन्यवाद.",

        help:
          "मी आपल्याला खालील विषयांबद्दल माहिती देऊ शकतो:\n\n🎓 कोर्सेस आणि अभ्यासक्रम\n💻 MS-CIT आणि KLiC\n📝 प्रवेश प्रक्रिया\n💰 कोर्स फी\n⏰ कालावधी आणि बॅच\n📜 प्रमाणपत्र\n🏫 सिस्टेलबद्दल माहिती\n📍 पत्ता आणि संपर्क\n\nआपल्याला काय जाणून घ्यायचे आहे?",

        fallback:
          "माफ करा, मला आपला प्रश्न पूर्णपणे समजला नाही. 😊\n\nआपण खालील विषयांबद्दल विचारू शकता:\n\n• कोर्सेस\n• MS-CIT / KLiC\n• प्रवेश आणि फी\n• कोर्सचा कालावधी\n• प्रमाणपत्र\n• संस्थेचा पत्ता\n• संपर्क माहिती\n\nअधिक माहितीसाठी +91 99231 81557 या क्रमांकावर संपर्क साधा.",
      },
    },
  };

  const text = content[isMarathi ? "mr" : "en"];

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: text.welcome,
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].sender === "bot") {
        return [{ ...prev[0], text: text.welcome }];
      }
      return prev;
    });
  }, [isMarathi]);

  // Marathi, English and Roman Marathi question matching
  const getBotResponse = (question) => {
    const q = question
      .toLowerCase()
      .replace(/[.,!?;:]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const has = (words) =>
      words.some((word) => q.includes(word));

    // Greetings
    if (
      /^(hi|hii|hello|hey|helo|namaskar|namaskaar|नमस्कार|हॅलो|हाय)[ ]*$/.test(q)
    ) {
      return text.answers.greeting;
    }

    // Thanks
    if (
      has([
        "thank",
        "thanks",
        "dhanyawad",
        "dhanyavad",
        "धन्यवाद",
        "आभार",
      ])
    ) {
      return text.answers.thanks;
    }

    // Help
    if (
      has([
        "help",
        "madat",
        "mala mahiti",
        "kay vicharu",
        "मदत",
        "माहिती",
        "काय विचारू",
      ])
    ) {
      return text.answers.help;
    }

    // Specific course questions
    if (
      has(["ms-cit", "mscit", "ms cit", "एमएससीआयटी"])
    ) {
      return text.answers.mscit;
    }

    if (
      has(["klic", "klic diploma", "केलिक", "केलिक डिप्लोमा"])
    ) {
      return text.answers.klic;
    }

    if (
      has(["tally", "टॅली", "टॅली कोर्स"])
    ) {
      return text.answers.tally;
    }

    if (
      has(["excel", "advanced excel", "एक्सेल"])
    ) {
      return text.answers.excel;
    }

    if (
      has([
        "python",
        "c programming",
        "programming",
        "coding",
        "कोडिंग",
        "प्रोग्रामिंग",
      ])
    ) {
      return text.answers.programming;
    }

    if (
      has([
        "graphic design",
        "web design",
        "designing",
        "ग्राफिक",
        "वेब डिझाइन",
        "डिझायनिंग",
      ])
    ) {
      return text.answers.designing;
    }

    if (
      has(["digital marketing", "डिजिटल मार्केटिंग"])
    ) {
      return text.answers.digital;
    }

    if (
      has(["video editing", "व्हिडिओ एडिटिंग"])
    ) {
      return text.answers.video;
    }

    if (
      has(["typing", "computer typing", "टायपिंग"])
    ) {
      return text.answers.typing;
    }

    // General courses
    if (
      has([
        "course",
        "courses",
        "कोर्स",
        "कोर्सेस",
        "abhyaskram",
        "अभ्यासक्रम",
        "shikavta",
        "kay shikavta",
        "what do you teach",
        "available courses",
      ])
    ) {
      return text.answers.courses;
    }

    // Admission
    if (
      has([
        "admission",
        "admit",
        "join",
        "enroll",
        "registration",
        "pravesh",
        "dakhla",
        "admission pahije",
        "mala admission",
        "प्रवेश",
        "दाखला",
        "अॅडमिशन",
        "नाव नोंदणी",
      ])
    ) {
      return text.answers.admission;
    }

    // Fees
    if (
      has([
        "fee",
        "fees",
        "cost",
        "price",
        "charges",
        "kiti paise",
        "kiti fee",
        "course chi fee",
        "फी",
        "फीस",
        "शुल्क",
        "पैसे",
        "किती रुपये",
      ])
    ) {
      return text.answers.fees;
    }

    // Duration
    if (
      has([
        "duration",
        "how long",
        "course period",
        "kalavadhi",
        "kiti mahine",
        "kiti divas",
        "कालावधी",
        "किती महिने",
        "किती दिवस",
      ])
    ) {
      return text.answers.duration;
    }

    // Eligibility
    if (
      has([
        "eligibility",
        "qualification",
        "education",
        "patrata",
        "shikshan",
        "पात्रता",
        "शिक्षण",
        "किती शिकलेले",
      ])
    ) {
      return text.answers.eligibility;
    }

    // Batch timing
    if (
      has([
        "batch",
        "batches",
        "timing",
        "time",
        "schedule",
        "class time",
        "batch timing",
        "vel",
        "वेळ",
        "बॅच",
        "क्लास",
        "कधी सुरू",
      ])
    ) {
      return text.answers.batches;
    }

    // Certificates
    if (
      has([
        "certificate",
        "certification",
        " प्रमाणपत्र",
        "certificate milel",
        "प्रमाणपत्र",
        "सर्टिफिकेट",
      ])
    ) {
      return text.answers.certificate;
    }

    // Online / Offline
    if (
      has([
        "online",
        "offline",
        "online course",
        "offline course",
        "ऑनलाइन",
        "ऑफलाइन",
      ])
    ) {
      return text.answers.online;
    }

    // Practical training
    if (
      has([
        "practical",
        "practice",
        "hands on",
        "प्रॅक्टिकल",
        "प्रात्यक्षिक",
        "सराव",
      ])
    ) {
      return text.answers.practical;
    }

    // YCMOU
    if (
      has([
        "ycmou",
        "yashwantrao",
        "यशवंतराव",
        "यशवंतराव चव्हाण",
        "यसीएमओयू",
      ])
    ) {
      return text.answers.ycmou;
    }

    // MKCL
    if (
      has([
        "mkcl",
        "एमकेसीएल",
      ])
    ) {
      return text.answers.mkcl;
    }

    // History
    if (
      has([
        "history",
        "established",
        "started",
        "when started",
        "suruvat",
        "sthapana",
        "itihas",
        "इतिहास",
        "स्थापना",
        "सुरुवात",
        "कधी सुरू",
      ])
    ) {
      return text.answers.history;
    }

    // Students
    if (
      has([
        "students",
        "learners",
        "how many students",
        "student count",
        "vidyarthi",
        "विद्यार्थी",
        "किती विद्यार्थी",
      ])
    ) {
      return text.answers.students;
    }

    // Mission
    if (
      has([
        "mission",
        "vision",
        "dh्येय",
        "ध्येय",
        "उद्देश",
        "purpose",
      ])
    ) {
      return text.answers.mission;
    }

    // About institute
    if (
      has([
        "about",
        "systel",
        "institute",
        "centre",
        "center",
        "computer class",
        "computer institute",
        "संस्था",
        "सिस्टेल",
        "कॉम्प्युटर सेंटर",
        "कंप्यूटर सेंटर",
      ])
    ) {
      return text.answers.about;
    }

    // WhatsApp
    if (
      has([
        "whatsapp",
        "whats app",
        "व्हॉट्सअॅप",
        "व्हाट्सअॅप",
        "वॉट्सअॅप",
      ])
    ) {
      return text.answers.whatsapp;
    }

    // Directions
    if (
      has([
        "direction",
        "map",
        "google map",
        "reach",
        "how to reach",
        "rasta",
        "कसे यायचे",
        "रस्ता",
        "मॅप",
        "गुगल मॅप",
      ])
    ) {
      return text.answers.directions;
    }

    // Location
    if (
      has([
        "where",
        "location",
        "address",
        "kutha",
        "pत्ता",
        "patta",
        "thikan",
        "कुठे",
        "पत्ता",
        "ठिकाण",
        "लोकेशन",
      ])
    ) {
      return text.answers.location;
    }

    // Contact
    if (
      has([
        "contact",
        "phone",
        "mobile",
        "email",
        "number",
        "call",
        "sampark",
        "फोन",
        "मोबाईल",
        "ईमेल",
        "नंबर",
        "संपर्क",
      ])
    ) {
      return text.answers.contact;
    }

    return text.answers.fallback;
  };

  const sendMessage = (value = message) => {
    const trimmed = value.trim();

    if (!trimmed || isTyping) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(trimmed);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: response,
        },
      ]);

      setIsTyping(false);
    }, 700);
  };

  const restartChat = () => {
    setMessages([
      {
        id: Date.now(),
        sender: "bot",
        text: text.welcome,
      },
    ]);

    setMessage("");
    setIsTyping(false);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open chatbot"
        className="fixed bottom-6 right-6 z-[9999] w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-xl shadow-blue-950/40 flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <FaTimes size={24} />
            </motion.span>
          ) : (
            <motion.span
              key="robot"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <FaRobot size={28} />
            </motion.span>
          )}
        </AnimatePresence>

        {!isOpen && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-green-400 border-[3px] border-[#101c35] rounded-full" />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-4 sm:right-6 z-[9998] w-[calc(100vw-32px)] sm:w-[380px] h-[min(570px,calc(100dvh-130px))] min-h-[400px] bg-[#101c35] border border-blue-400/20 rounded-3xl shadow-2xl shadow-black/50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-blue-700 to-cyan-600 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                  <FaRobot className="text-white text-xl" />
                </div>

                <div>
                  <h3 className="text-white font-bold text-base">
                    {text.title}
                  </h3>

                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-300 rounded-full" />
                    <p className="text-blue-50 text-xs">
                      {text.online}
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={restartChat}
                title={text.restart}
                aria-label={text.restart}
                className="text-white/90 hover:text-white p-2 rounded-xl hover:bg-white/10 transition"
              >
                <FaRedo size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 chatbot-scroll">
              <div className="text-center">
                <span className="text-[10px] text-gray-500 bg-[#1a2c48] px-3 py-1 rounded-full">
                  SYSTEL COMPUTER CENTRE
                </span>
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${
                    msg.sender === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <div className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                      <FaRobot className="text-white text-sm" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] px-4 py-3 text-sm leading-6 whitespace-pre-line ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl rounded-br-sm"
                        : "bg-[#1c304e] text-gray-200 border border-blue-400/10 rounded-2xl rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.sender === "user" && (
                    <div className="w-8 h-8 shrink-0 rounded-xl bg-[#29415f] flex items-center justify-center">
                      <FaUser className="text-cyan-300 text-sm" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                    <FaRobot className="text-white text-sm" />
                  </div>

                  <div className="bg-[#1c304e] px-4 py-3 rounded-2xl flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-300 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-cyan-300 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-2 h-2 bg-cyan-300 rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              {/* Quick Questions */}
              {messages.length === 1 && (
                <div className="pt-2">
                  <p className="text-xs text-gray-400 font-semibold mb-3">
                    {text.quickTitle}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {text.quickQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => sendMessage(question)}
                        className="text-xs text-cyan-200 bg-blue-500/10 border border-blue-400/20 rounded-full px-3 py-2 hover:bg-blue-500/20 hover:border-cyan-300/50 transition"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Contact Shortcuts */}
            <div className="px-4 pb-2 flex gap-2">
              <a
                href="https://wa.me/919923181557"
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-green-500/10 border border-green-500/20 text-green-300 text-xs font-semibold hover:bg-green-500/20 transition"
              >
                <FaWhatsapp />
                WhatsApp
              </a>

              <a
                href="tel:+919923181557"
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold hover:bg-blue-500/20 transition"
              >
                <FaPhoneAlt />
                Call Us
              </a>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="px-4 py-3 border-t border-blue-400/10 bg-[#0c172b]"
            >
              <div className="flex items-center gap-2 bg-[#1a2b45] border border-blue-400/20 rounded-2xl px-3 py-2 focus-within:border-cyan-400/60 transition">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={text.placeholder}
                  className="flex-1 min-w-0 bg-transparent outline-none text-white text-sm placeholder:text-gray-500"
                />

                <button
                  type="submit"
                  disabled={!message.trim() || isTyping}
                  aria-label={text.send}
                  className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 transition"
                >
                  <FaPaperPlane size={14} />
                </button>
              </div>

              <p className="text-center text-[10px] text-gray-500 mt-2">
                {text.powered}
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .chatbot-scroll {
          scrollbar-width: thin;
          scrollbar-color: #34577e transparent;
        }

        .chatbot-scroll::-webkit-scrollbar {
          width: 4px;
        }

        .chatbot-scroll::-webkit-scrollbar-thumb {
          background: #34577e;
          border-radius: 10px;
        }
      `}</style>
    </>
  );
};

export default Chatbot;
