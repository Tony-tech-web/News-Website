import React from "react";
import { Card, CardContent, CardHeader, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

const demoProjects = [
  {
    title: "Portfolio Website",
    desc: "A responsive personal site with React + Vite.",
    link: "#"
  },
  {
    title: "JavaFX Virtual Stylist",
    desc: "Analyzes user features to suggest outfits.",
    link: "#"
  },
  {
    title: "Raspberry Pi Media Controller",
    desc: "Keypad-controlled media player using Python.",
    link: "#"
  }
];

export default function Projects(){
  return (
    <section id="projects" className="container" style={{padding:'20px 0 10px'}}>
      <h2 style={{margin:'0 0 12px'}}>Projects</h2>
      <div className="grid projects">
        {demoProjects.map((p,i)=> (
          <Card key={i}>
            <CardHeader>
              <strong>{p.title}</strong>
            </CardHeader>
            <CardContent>
              <p className="muted" style={{minHeight:48}}>{p.desc}</p>
            </CardContent>
            <CardFooter>
              <a href={p.link}><Button>View</Button></a>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
