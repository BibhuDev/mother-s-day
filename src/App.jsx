import { motion } from "framer-motion";
import { useState } from "react";
import {
  Heart,
  HeartHandshake,
  Smile,
  Shield,
} from "lucide-react";

import pic1 from "./assets/pic1.jpeg";
import pic2 from "./assets/pic2.jpeg";
import pic3 from "./assets/pic3.jpeg";
import pic4 from "./assets/pic4.jpeg";

function App() {
  const [showMessage, setShowMessage] = useState(false);

  const reasons = [
    {
      icon: <HeartHandshake size={40} />,
      text: "You always support me no matter what.",
    },
    {
      icon: <Smile size={40} />,
      text: "You make difficult days feel easier.",
    },
    {
      icon: <Shield size={40} />,
      text: "You protected me through every phase of life.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-rose-100 to-pink-200 text-gray-800 overflow-hidden relative">

      {/* FLOATING HEARTS */}
      <Heart
        className="absolute top-10 left-10 text-pink-300 animate-pulse"
        size={40}
      />

      <Heart
        className="absolute top-40 right-20 text-rose-300 animate-bounce"
        size={30}
      />

      <Heart
        className="absolute bottom-20 left-20 text-pink-400 animate-pulse"
        size={50}
      />

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative">

        <motion.img
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          src={pic4}
          alt="Mom"
          className="w-52 h-52 object-cover rounded-full shadow-2xl border-4 border-white"
        />

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold mt-8 font-['Playfair_Display']"
        >
          Happy Mother’s Day ❤️
        </motion.h1>

        {/* <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="max-w-2xl mt-6 text-lg md:text-2xl leading-relaxed"
        >
          Thank you for every sacrifice, every sleepless night,
          every prayer, and every moment of unconditional love.
          Everything I am today exists because of you.
        </motion.p> */}

      </section>

      {/* PHOTO GALLERY */}
      <section className="px-6 py-20">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 font-['Playfair_Display']"
        >
          Beautiful Memories 📸
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {[pic1, pic2, pic3, pic4].map((photo, index) => (
            <motion.img
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              src={photo}
              alt="Memory"
              className="rounded-3xl shadow-2xl h-80 w-full object-cover"
            />
          ))}

        </div>
      </section>

      {/* REASONS SECTION */}
      <section className="px-6 py-24">

        {/* <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-['Playfair_Display']">
          Reasons I Love You ❤️
        </h2> */}

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {reasons.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-10 shadow-2xl"
            >

              <div className="text-pink-500 mb-6">
                {item.icon}
              </div>

              <p className="text-lg leading-8 font-medium">
                {item.text}
              </p>

            </motion.div>
          ))}

        </div>

      </section>

      {/* LETTER SECTION */}
      <section className="px-6 py-24 flex justify-center">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl bg-white/70 backdrop-blur-lg rounded-3xl p-10 md:p-16 shadow-2xl"
        >

          <h2 className="text-4xl md:text-5xl font-bold text-center mb-10 font-['Playfair_Display']">
            A Letter To You 💌
          </h2>

          <p className="text-lg md:text-xl leading-10 text-gray-700">
            ମୋ ପ୍ରତି ସବୁବେଳେ ବିଶ୍ୱାସ ରଖିଥିବା ପାଇଁ ଧନ୍ୟବାଦ।

            <br /><br />

            ତୁମର ସମସ୍ତ ପରିଶ୍ରମ, ତ୍ୟାଗ ଏବଂ ଭଲପାଇବା ପାଇଁ
            ମୁଁ ସଦା ଋଣୀ ରହିବି।

            <br /><br />

            ମୁଁ ସବୁ କଥା କହିପାରେ ନାହିଁ,
            କିନ୍ତୁ ତୁମେ ମୋ ପାଇଁ କେତେ ଜରୁରୀ,
            ସେଥିକି ମୁଁ ସବୁବେଳେ ମନେ ରଖିବି। ❤️
          </p>

        </motion.div>

      </section>

      {/* SURPRISE BUTTON */}
      <section className="px-6 py-20 text-center">

        <button
          onClick={() => setShowMessage(true)}
          className="bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white px-10 py-5 rounded-full text-xl shadow-2xl"
        >
          Click For A Surprise ❤️
        </button>

        {showMessage && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mt-10 text-4xl md:text-6xl font-bold font-['Playfair_Display']"
          >
            Next Sunday chicken biryani baneidabu please :D
          </motion.div>
        )}

      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-lg text-gray-600">
        Made with ❤️ by Gugul
      </footer>

    </div>
  );
}

export default App;