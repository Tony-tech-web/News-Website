import React from "react";

export default function Navbar(){
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <div className="brand">Tony<span style={{color:'#60a5fa'}}>.</span></div>
        <div style={{display:'flex', gap:12}}>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}
