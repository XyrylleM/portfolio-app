/*
File name: Home.js
Student's Name: Xyrylle Maputol
Course: COMP229 - Web Application Development
StudentID: 301362512
Date: August 1, 2025
*/

import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page home">
      <h1>Welcome to My Portfolio</h1>
      
      <p className="ci-cd-demo" style={{ backgroundColor: '#f0f0f0', padding: '10px', margin: '20px 0' }}>
        This update was deployed automatically via CI/CD pipeline!
      </p>
      <p>Build timestamp: {new Date().toLocaleString()}</p>

      <p className="mission">My mission is to take what I have learn throughout this year's Web Development course and build a functional website.</p>
      <Link to="/about" className="cta-button">Learn More About Me</Link>
    </div>
  );
}