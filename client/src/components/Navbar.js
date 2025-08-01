/*
File name: Navbar.js
Student's Name: Xyrylle Maputol
Course: COMP229 - Web Application Development
StudentID: 301362512
Date: August 1, 2025
*/

import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Logo />
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About Me</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact Me</Link>
      </div>
    </nav>
  );
}