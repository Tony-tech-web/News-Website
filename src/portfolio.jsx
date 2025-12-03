import React, { useState } from "react";
import { motion } from "framer-motion";
import { button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { Switch } from "./components/ui/switch";

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [projects, setProjects] = useState([
    {
      title: "E-Commerce Website",
      proof: "ecommerce.png",
      duration: "4 months",
    },
    { title: "AI Chatbot", proof: "chatbot.png", duration: "3 months" },
    {
      title: "Portfolio Website",
      proof: "portfolio.png",
      duration: "2 months",
    },
  ]);

  const [achievements, setAchievements] = useState([
    "Won University Hackathon 2024",
    "Certified in Python (Google IT Certification)",
    "Built a Chatbot for Customer Support",
  ]);

  // Function to add a new project
  const addProject = () => {
    const newProject = {
      title: "Machine Learning Model",
      proof:
        "C:/Users/Anthony/Pictures/Wallpapers/wallpaperflare.com_wallpaper.jpg",
      duration: "6 months",
    };
    setProjects([...projects, newProject]);
  };

  // Function to add a new achievement
  const addAchievement = () => {
    setAchievements([...achievements, "New Achievement Added!"]);
  };

  return (
    <div
      className={darkMode ? "bg-gray-900 text-white" : "bg-white text-black"}
    >
      <div className="p-4 flex justify-between">
        <h1 className="text-xl font-bold">Alidu Anthony's Portfolio</h1>
        <Switch checked={darkMode} onCheckedChange={setDarkMode} />
      </div>

      <div className="p-4">
        <h2 className="text-lg font-semibold">About Me</h2>
        <p>
          I am a Computer Science student specializing in Information
          Technology. Passionate about coding, the internet, and building
          innovative projects. Here are some of my works:
        </p>
      </div>

      {/* Projects Section */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <h2 className="text-lg font-semibold">{project.title}</h2>
              <p className="text-sm">Duration: {project.duration}</p>
              <img
                src={project.proof}
                alt="Project Proof"
                className="mt-2 w-full h-40 object-cover rounded"
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="p-4 flex justify-center">
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button className="bg-green-500 text-white mt-4" onClick={addProject}>
            Add New Project
          </Button>
        </motion.div>
      </div>

      {/* Achievements Section */}
      <div className="p-4">
        <h2 className="text-lg font-semibold">Achievements</h2>
        <ul className="list-disc pl-5">
          {achievements.map((achieve, index) => (
            <li key={index}>{achieve}</li>
          ))}
        </ul>
      </div>

      <div className="p-4 flex justify-center">
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            className="bg-yellow-500 text-white mt-4"
            onClick={addAchievement}
          >
            Add New Achievement
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Portfolio;
