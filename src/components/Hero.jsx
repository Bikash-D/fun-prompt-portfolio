import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  return (
    <section className=" border-0 h-screen flex flex-col justify-center items-center bg-gradient-to-r from -indigo-600 to-purple-600 text-white text-center">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold mb-4"
      >
        Hi, I'm Bikash Bhandari
        <div>
        <img  className="flex justify-center mx-auto" width="250" height="250"src="bikash.jpg"></img>
        </div>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="text-2xl mb-6"
      >
        <Typewriter
          words={[
            "Frontend Developer 🌐",
            "Full Stack Learner 💻",
            "React & Tailwind ⚡",
          ]}
          loop={0} // infinite
          cursor
          cursorStyle="_"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={2000}
        />
      </motion.div>

      <motion.a
        href="#projects"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="px-6 py-3 bg-white text-blue-600 font-semibold rounded hover:bg-gray-200 transition"
      >
        View My Work
      </motion.a>
    </section>
  );
};

export default Hero;
