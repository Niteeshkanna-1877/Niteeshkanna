import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MagicBg = () => {
  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900 to-black opacity-95" />

      <motion.div
        className="absolute w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-30"
        animate={{ x: [0, 200, 0], y: [0, 100, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        style={{ top: "10%", left: "10%" }}
      />

      <motion.div
        className="absolute w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"
        animate={{ x: [0, -150, 0], y: [0, 120, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        style={{ bottom: "10%", right: "10%" }}
      />
    </div>
  );
};

export const services = [
  {
    id: "stage-magic",
    title: "Stage Magic",
    desc: "Amazing stage magic with lights, music, comedy, audience interaction and grand illusions.",
    image: "/Mystic Illusions.webp",
    bg: "from-[#1f2937] to-[#111827]",
    details:
      "Best for school functions, church programs, public events and stage celebrations.",
    prices: [
      { time: "1 Hour", price: "₹8,000" },
      { time: "2 Hours", price: "₹14,000" },
      { time: "3 Hours", price: "₹20,000" },
    ],
  },
  {
    id: "close-up-magic",
    title: "Close-up Magic",
    desc: "Magic tricks performed very close to the audience.",
    image: "/magic2.jpg",
    bg: "from-[#1e3a8a] to-[#0f172a]",
    details:
      "Perfect for small gatherings, birthday parties, family events and table-to-table entertainment.",
    prices: [
      { time: "1 Hour", price: "₹5,000" },
      { time: "2 Hours", price: "₹9,000" },
      { time: "3 Hours", price: "₹13,000" },
    ],
  },
  {
    id: "wedding-show",
    title: "Wedding Show",
    desc: "Elegant entertainment for weddings and receptions.",
    image: "/wedding show.jpg",
    bg: "from-[#dc2626] to-[#7f1d1d]",
    details:
      "Special wedding magic show with couple entry effects, romantic illusions and guest interaction.",
    prices: [
      { time: "1 Hour", price: "₹10,000" },
      { time: "2 Hours", price: "₹18,000" },
      { time: "3 Hours", price: "₹25,000" },
    ],
  },
  {
    id: "corporate-show",
    title: "Corporate Show",
    desc: "Professional magic entertainment for company events.",
    image: "/magic5.jpg",
    bg: "from-[#7c3aed] to-[#312e81]",
    details:
      "Suitable for corporate meetings, annual day, product launch and employee engagement programs.",
    prices: [
      { time: "1 Hour", price: "₹12,000" },
      { time: "2 Hours", price: "₹22,000" },
      { time: "3 Hours", price: "₹30,000" },
    ],
  },
  {
    id: "kids-magic-show",
    title: "Kids Magic Show",
    desc: "Fun-filled magical moments for children and families.",
    image: "/birthday magic.jpg",
    bg: "from-[#ec4899] to-[#9d174d]",
    details:
      "Best for birthday parties, kids events and family celebrations with colorful props.",
    prices: [
      { time: "1 Hour", price: "₹6,000" },
      { time: "2 Hours", price: "₹11,000" },
      { time: "3 Hours", price: "₹15,000" },
    ],
  },
];

function OurServices() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      <MagicBg />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          Our Services
        </h1>

        <p className="text-center text-purple-100 max-w-2xl mx-auto mb-12">
          Choose your favourite magic show and view complete details with hourly
          price packages.
        </p>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220 }}
              className="rounded-3xl overflow-hidden shadow-2xl bg-white/95 backdrop-blur-md"
            >
              <div
                className={`relative h-56 bg-gradient-to-br ${item.bg} overflow-hidden`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-white -mt-8 pt-10 pb-6 px-6 rounded-t-[40px] text-center relative z-10">
                <h2 className="text-2xl font-bold mb-2 text-gray-900">
                  {item.title}
                </h2>

                <p className="text-gray-500 text-sm mb-5 leading-6">
                  {item.desc}
                </p>

                <button
                  onClick={() => navigate(`/our-services/${item.id}`)}
                  className="px-6 py-2 border border-gray-400 rounded-full hover:bg-black hover:text-white transition"
                >
                  Look Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OurServices;