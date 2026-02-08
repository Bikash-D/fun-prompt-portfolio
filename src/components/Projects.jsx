import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    { name: "Portfolio Website", description: "My personal portfolio with React & Tailwind", github: "#", live: "#" },
    { name: "website-using-react-router", description: "React-Router-Project", github: "#", live: "#" },
    { name: "Mega project", description: "used react-router-contextapi-appwrite as backend", github: "#", live: "#" },
  ];
  return (
    <section id="projects" className="p-12 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-3xl font-bold mb-8 text-center"
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((proj, idx) => (
          <ProjectCard key={idx} project={proj} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
