import React from "react";

const list = ["React", "Java (JavaFX)", "Python", "Vite", "Git/GitHub", "Node.js", "Raspberry Pi", "Tailwind CSS (basic)"];

export default function Skills(){
  return (
    <section id="skills" className="container" style={{padding:'20px 0 10px'}}>
      <h2 style={{margin:'0 0 12px'}}>Skills</h2>
      <div className="skills">
        {list.map((s,i)=> <span key={i} className="badge">{s}</span>)}
      </div>
    </section>
  );
}
