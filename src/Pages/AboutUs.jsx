
import { motion } from "framer-motion";
import React, { useState } from "react";
import {
  FaLightbulb,
  FaGlobeAsia,
  FaSmile,
  FaStar,
  FaUsers,
  FaHatWizard,
} from "react-icons/fa";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};



const features = [
  {
    icon: <FaLightbulb />,
    title: "Creativity",
    text: "We design unforgettable performances with fresh ideas, elegant staging, and audience-first presentation.",
  },
  {
    icon: <FaGlobeAsia />,
    title: "Worldwide",
    text: "Our show concepts can be adapted for local events, destination celebrations, and premium stage experiences.",
  },
  {
    icon: <FaSmile />,
    title: "Unique Styles",
    text: "From grand illusion to close-up magic, each performance style is tailored to suit the mood of the event.",
  },
];

const lastCards = [
  {
    icon: <FaStar />,
    title: "Premium Performances",
    text: "Every show is crafted with elegance, energy, and precision to create a truly memorable experience.",
  },
  {
    icon: <FaHatWizard />,
    title: "Magical Moments",
    text: "We turn ordinary events into unforgettable celebrations with illusion, wonder, and surprise.",
  },
  {
    icon: <FaUsers />,
    title: "Audience Connection",
    text: "Our team focuses on engaging the audience and creating joyful interactions for all age groups.",
  },
];

const sparkles = Array.from({ length: 30 });
const doves = Array.from({ length: 4 });
const hats = Array.from({ length: 3 });
const wands = Array.from({ length: 4 });


function AboutUs() {
  
  const initialForm = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  };

  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState(initialForm);

  const handleOpenPopup = () => {
    setFormData(initialForm);
    setShowPopup(true);
  };

  const handleCancel = () => {
    setFormData(initialForm);
    setShowPopup(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Data:", formData);
    setFormData(initialForm);
    setShowPopup(false);
  };


  return (
    <div className="w-full min-h-screen bg-white overflow-x-hidden">
      {/* Top Magical Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-white to-slate-200 px-6 py-20 md:py-28">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-[-80px] top-10 h-72 w-72 rounded-full bg-yellow-300/20 blur-3xl animate-pulse" />
          <div className="absolute right-[-80px] top-20 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl animate-pulse" />
          <div className="absolute left-1/3 bottom-0 h-72 w-72 rounded-full bg-yellow-200/20 blur-3xl animate-pulse" />
        </div>

        {/* Glittering stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {sparkles.map((_, i) => (
            <span
              key={i}
              className="absolute text-yellow-400 opacity-80 animate-pulse select-none"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${8 + Math.random() * 18}px`,
                animationDuration: `${1.5 + Math.random() * 3}s`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              ✦
            </span>
          ))}
        </div>

        {/* Flying doves */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {doves.map((_, i) => (
            <div
              key={i}
              className={`absolute text-white/90 text-2xl md:text-4xl animate-dove-fly-${(i % 4) + 1}`}
              style={{
                top: `${15 + i * 15}%`,
                left: i % 2 === 0 ? "-10%" : "100%",
                textShadow: "0 0 10px rgba(255,255,255,0.6)",
              }}
            >
              🕊
            </div>
          ))}
        </div>

        {/* Magic hats */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {hats.map((_, i) => (
            <div
              key={i}
              className={`absolute animate-float-hat-${i + 1}`}
              style={{
                left: i === 0 ? "6%" : i === 1 ? "82%" : "14%",
                top: i === 0 ? "18%" : i === 1 ? "68%" : "72%",
              }}
            >
              <div className="relative">
                <div className="w-12 h-7 md:w-16 md:h-9 bg-black rounded-t-full shadow-lg" />
                <div className="w-16 h-3 md:w-20 md:h-4 bg-black rounded-full -mt-1 -ml-2 shadow-lg" />
                <span className="absolute -top-3 left-4 text-yellow-400 text-lg animate-pulse">
                  ✨
                </span>
                <span className="absolute top-0 -right-3 text-yellow-300 text-sm animate-bounce">
                  ✦
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Magic wands */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {wands.map((_, i) => (
            <div
              key={i}
              className={`absolute rotate-[-25deg] animate-float-wand-${(i % 4) + 1}`}
              style={{
                right: i % 2 === 0 ? "8%" : "18%",
                top: `${18 + i * 18}%`,
              }}
            >
              <div className="relative flex items-center">
                <span className="absolute -left-3 -top-4 text-yellow-400 text-xl md:text-2xl animate-spin-slow">
                  ✦
                </span>
                <div className="w-16 md:w-24 h-1.5 rounded-full bg-gradient-to-r from-slate-800 to-slate-500" />
                <span className="absolute left-4 -top-5 text-yellow-300 text-sm md:text-lg animate-pulse">
                  ✨
                </span>
                <span className="absolute left-10 top-2 text-yellow-400 text-sm animate-bounce">
                  ✦
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Main content */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm md:text-base font-semibold tracking-[0.18em] text-slate-600 uppercase"
          >
            Premium Magic Show Experience
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight"
          >
            MEET OUR TEAM
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-slate-700 text-base md:text-xl leading-8 max-w-3xl mx-auto"
          >
            We bring imagination, stage presence, and unforgettable magical
            moments together to create performances that leave every audience
            amazed. Our team focuses on creativity, precision, and premium event
            entertainment.
          </motion.p>
 {/* CONTACT BUTTON */}
        <motion.div className="mt-10">
          <button
            className="relative overflow-hidden border border-slate-800 px-8 py-3 md:px-10 md:py-4 text-sm font-semibold tracking-[0.18em] text-slate-900 uppercase transition duration-300 hover:bg-slate-900 hover:text-yellow-300"
            onClick={handleOpenPopup}
          >
            Contact
            <span className="absolute inset-0 bg-gradient-to-r from-yellow-300/0 via-yellow-200/30 to-yellow-300/0 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000" />
          </button>
        </motion.div>

        {/* POPUP */}
        {showPopup && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white w-[90%] max-w-md rounded-xl p-6 shadow-2xl">
              <h2 className="text-xl font-bold text-center mb-4">
                Contact Form
              </h2>

              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                  required
                />

                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                  required
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                  required
                />

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
                  >
                    Submit
                  </button>

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[70%] h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-70" />
    </section>
       

      {/* Wide Banner Image */}
      <section className="w-full overflow-hidden">
        <motion.img
          src="/magicbanner.png"
          alt="About us banner"
          className="w-full h-[220px] md:h-[320px] lg:h-[380px] object-cover"
          initial={{ scale: 1.08, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        />
      </section>

      {/* Feature Section */}
      <section className="bg-white px-6 py-16 md:py-20">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14"
        >
          {features.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="text-center px-4"
            >
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-slate-700 text-3xl text-slate-700 shadow-sm">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold text-slate-800">
                {item.title}
              </h3>

              <p className="mt-4 text-sm md:text-base leading-7 text-slate-600">
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Last Animated Cards Section */}
      <section className="bg-slate-50 px-6 py-16 md:py-20">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={fadeUp} className="text-center mb-12">
            <p className="text-sm md:text-base font-semibold tracking-wide text-yellow-600">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-slate-800">
              Creating Magic Beyond Expectations
            </h2>
            <p className="mt-5 text-slate-600 text-base md:text-lg leading-8 max-w-3xl mx-auto">
              We combine performance, elegance, and audience engagement to make
              every event feel extraordinary and full of wonder.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lastCards.map((card, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -10, scale: 1.04 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="group rounded-2xl bg-white p-8 shadow-md hover:shadow-2xl border border-slate-200 transition duration-300"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-3xl text-yellow-600 group-hover:rotate-12 transition duration-300">
                  {card.icon}
                </div>

                <h3 className="text-2xl font-semibold text-slate-800">
                  {card.title}
                </h3>

                <p className="mt-4 text-sm md:text-base leading-7 text-slate-600">
                  {card.text}
                </p>

                <div className="mt-6 h-1 w-12 bg-yellow-500 rounded-full group-hover:w-20 transition-all duration-300"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <style jsx>{`
        .animate-spin-slow {
          animation: spinSlow 6s linear infinite;
        }

        .animate-float-hat-1 {
          animation: floatHat1 6s ease-in-out infinite;
        }
        .animate-float-hat-2 {
          animation: floatHat2 7s ease-in-out infinite;
        }
        .animate-float-hat-3 {
          animation: floatHat3 5.5s ease-in-out infinite;
        }

        .animate-float-wand-1 {
          animation: floatWand1 5s ease-in-out infinite;
        }
        .animate-float-wand-2 {
          animation: floatWand2 6s ease-in-out infinite;
        }
        .animate-float-wand-3 {
          animation: floatWand3 6.5s ease-in-out infinite;
        }
        .animate-float-wand-4 {
          animation: floatWand4 5.8s ease-in-out infinite;
        }

        .animate-dove-fly-1 {
          animation: doveFly1 16s linear infinite;
        }
        .animate-dove-fly-2 {
          animation: doveFly2 18s linear infinite;
        }
        .animate-dove-fly-3 {
          animation: doveFly3 20s linear infinite;
        }
        .animate-dove-fly-4 {
          animation: doveFly4 17s linear infinite;
        }

        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes floatHat1 {
          0%,
          100% {
            transform: translateY(0px) rotate(-4deg);
          }
          50% {
            transform: translateY(-12px) rotate(4deg);
          }
        }

        @keyframes floatHat2 {
          0%,
          100% {
            transform: translateY(0px) rotate(5deg);
          }
          50% {
            transform: translateY(-10px) rotate(-3deg);
          }
        }

        @keyframes floatHat3 {
          0%,
          100% {
            transform: translateY(0px) rotate(-2deg);
          }
          50% {
            transform: translateY(-14px) rotate(5deg);
          }
        }

        @keyframes floatWand1 {
          0%,
          100% {
            transform: translateY(0px) rotate(-25deg);
          }
          50% {
            transform: translateY(-10px) rotate(-18deg);
          }
        }

        @keyframes floatWand2 {
          0%,
          100% {
            transform: translateY(0px) rotate(-22deg);
          }
          50% {
            transform: translateY(-12px) rotate(-28deg);
          }
        }

        @keyframes floatWand3 {
          0%,
          100% {
            transform: translateY(0px) rotate(-24deg);
          }
          50% {
            transform: translateY(-8px) rotate(-19deg);
          }
        }

        @keyframes floatWand4 {
          0%,
          100% {
            transform: translateY(0px) rotate(-26deg);
          }
          50% {
            transform: translateY(-11px) rotate(-20deg);
          }
        }

        @keyframes doveFly1 {
          0% {
            transform: translateX(0) translateY(0) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          50% {
            transform: translateX(55vw) translateY(-30px) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(120vw) translateY(-10px) scale(0.9);
            opacity: 0;
          }
        }

        @keyframes doveFly2 {
          0% {
            transform: translateX(0) translateY(0) scale(0.7);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          50% {
            transform: translateX(-55vw) translateY(-25px) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(-120vw) translateY(-5px) scale(0.85);
            opacity: 0;
          }
        }

        @keyframes doveFly3 {
          0% {
            transform: translateX(0) translateY(0) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          50% {
            transform: translateX(60vw) translateY(-40px) scale(1.1);
            opacity: 1;
          }
          100% {
            transform: translateX(125vw) translateY(-10px) scale(0.9);
            opacity: 0;
          }
        }

        @keyframes doveFly4 {
          0% {
            transform: translateX(0) translateY(0) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          50% {
            transform: translateX(-60vw) translateY(-35px) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(-125vw) translateY(-10px) scale(0.85);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default AboutUs;