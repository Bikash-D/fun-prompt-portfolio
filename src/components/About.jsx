import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section
      id="about"
      className="p-12 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>
      <p className="text-lg text-center max-w-3xl mx-auto">
        I am Bikash Bhandari, an aspiring Full Stack Developer. Currently learning React, Tailwind CSS, and working on real projects. I enjoy building dynamic, responsive, and modern web applications.
      </p>
    </motion.section>
  );
};

export default About;
