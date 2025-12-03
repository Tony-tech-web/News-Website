import React from "react";
import { Card, CardContent, CardHeader } from "../components/ui/Card";

export default function About(){
  return (
    <section id="about" className="container" style={{padding:'30px 0'}}>
      <Card>
        <CardHeader>
          <h2 style={{margin:0}}>About Me</h2>
        </CardHeader>
        <CardContent>
          <p className="muted" style={{fontSize:16, lineHeight:1.7}}>
            I’m an IT-focused computer science student who enjoys building front-end experiences and tinkering with hardware projects. 
            I’ve worked with Java (JavaFX), Python (automation), and React (web UIs). I’m big on clean structure and performance.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
