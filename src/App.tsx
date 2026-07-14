import { useState } from "react";
import "./App.css";
import data from "./projects.json";
import ProjectCard from "./components/ProjectCard";

function App() {
  return (
    <>
      <section id="project-cards">
        {Object.entries(data).map((item) => {
          return <ProjectCard key={item[0]} project={item[1]} />;
        })}
      </section>
    </>
  );
}

export default App;
