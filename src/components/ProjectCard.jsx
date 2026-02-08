import { motion } from "framer-motion";

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-6 border rounded-lg shadow hover:shadow-xl transition bg-white dark:bg-gray-800"
    >
      <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
      <p>{project.description}</p>
      <div className="mt-3 flex gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            className="text-blue-500 hover:underline"
          >
            GitHub
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            className="text-green-500 hover:underline"
          >
            Live
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
