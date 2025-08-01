/*
File name: Home.js
Student's Name: Xyrylle Maputol
Course: COMP229 - Web Application Development
StudentID: 301362512
Date: August 1, 2025
*/
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page home">
      <h1>Welcome to My Portfolio</h1>
      <p className="mission">My mission is to take what I have learn throughout this year's Web Development course and build a functional website.</p>
      <Link to="/about" className="cta-button">Learn More About Me</Link>
    </div>
  );
}