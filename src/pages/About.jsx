import React from "react";
import { motion } from "framer-motion";
import bgImg from "../assets/cokebg.jfif";

const sections = [
  {
    title: "👋 About Us",
    content:
      "Welcome to our recipe platform — a place where cooking becomes simple, enjoyable, and accessible for everyone.",
  },
  {
    content:
      "I’m Avinash, the creator of this website. This platform was built to simplify cooking for beginners and make everyday meals practical and enjoyable.",
  },
  {
    title: "🍳 What We Do",
    list: [
      "Simple and easy-to-follow recipes",
      "Step-by-step instructions",
      "Quick meals",
      "Budget-friendly dishes",
    ],
  },
  {
    title: "🎯 Our Mission",
    content:
      "Our mission is to simplify cooking and make it accessible to everyone.",
  },
  {
    title: "👨‍🍳 Who This Is For",
    list: ["Beginners", "Students", "Busy people", "Food lovers"],
  },
  {
    title: "⭐ Why Choose Us",
    list: [
      "Easy recipes",
      "No complex ingredients",
      "Beginner-friendly",
      "Clean experience",
    ],
  },
  {
    title: "📬 Get in Touch",
    content: "Have suggestions or feedback? We’d love to hear from you!",
  },
];

const About = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      // style={{ backgroundImage: `url(${bgImg})` }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 backdrop-blur-sm"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto py-16 px-4 space-y-6">
        {sections.map((sec, i) => (
          
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={`
              w-full md:w-[45%]
              ${i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}
            `}
          >

            {/* GLASS CARD */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition-all duration-300">
              
              {sec.title && (
                <h2 className="text-2xl font-bold text-white mb-3">
                  {sec.title}
                </h2>
              )}

              {sec.content && (
                <p className="text-gray-200 text-sm md:text-base leading-relaxed">
                  {sec.content}
                </p>
              )}

              {sec.list && (
                <ul className="list-disc pl-5 space-y-1 text-gray-200 text-sm md:text-base">
                  {sec.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default About;