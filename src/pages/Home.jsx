import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Projects />
      <Footer />
    </>
  );
};

export default Home;

// src/pages/Home.jsx
// import React, { useContext } from "react";
// import { SectionContext } from "../context/ThemeContext";

// import About from "../components/About";
// import Projects from "../components/Projects";
// import Contact from "../components/Contact";

// const Home = () => {
//   const { activeSection } = useContext(SectionContext);

//   return (
//     <div>
//       {activeSection === "home" && <h1 className="text-5xl text-center mt-20">Welcome to My Portfolio</h1>}
//       {activeSection === "about" && <About />}
//       {activeSection === "projects" && <Projects />}
//       {activeSection === "contact" && <Contact />}
//     </div>
//   );
// };

// export default Home;
