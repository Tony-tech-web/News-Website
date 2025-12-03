import React from "react";
import { Button } from "../components/ui/Button";

export default function Contact(){
  return (
    <section id="contact" className="container" style={{padding:'30px 0 20px'}}>
      <div className="card content">
        <h2>Contact</h2>
        <p className="muted">Want to collaborate or have a project for me?</p>
        <div style={{display:'flex', gap:12, marginTop:8}}>
          <a href="mailto:alidu.tony@example.com"><Button>Email Me</Button></a>
          <a href="https://github.com/" target="_blank" rel="noreferrer"><Button variant="ghost">GitHub</Button></a>
        </div>
      </div>
    </section>
  );
}
