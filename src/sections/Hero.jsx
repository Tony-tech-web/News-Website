import React from "react";
import { Button } from "../components/ui/Button";

export default function Hero(){
  return (
    <header className="hero container">
      <div>
        <p className="badge" style={{display:'inline-block'}}>Information Technology Student</p>
        <h1>Hi, I'm Tony — I build clean, fast UIs.</h1>
        <p className="muted" style={{fontSize:18, maxWidth:640}}>
          Passionate about React, Java, and practical projects. I like turning ideas into smooth, responsive interfaces.
        </p>
        <div style={{display:'flex', gap:12, marginTop:18}}>
          <a href="#projects"><Button>See Projects</Button></a>
          <a href="#contact"><Button variant="ghost">Contact Me</Button></a>
        </div>
      </div>
      <div style={{display:'flex', justifyContent:'center'}}>
        <div className="card" style={{padding:12}}>
          <img className="round" src="https://picsum.photos/520/360" alt="preview" width="520" height="360" />
        </div>
      </div>
    </header>
  );
}
