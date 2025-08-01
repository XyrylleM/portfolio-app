/*
File name: About.js
Student's Name: Xyrylle Maputol
Course: COMP229 - Web Application Development
StudentID: 301362512
Date: August 1, 2025
*/

export default function About() {
  return (
    <div className="page about">
      <h1>About Me</h1>
      <div className="about-content">
        <img 
          src="/assets/profile.jpg" 
          alt="Xyrylle Maputol" 
          className="profile-pic"
        />
        <div className="bio">
          <h2>Xyrylle Maputol</h2>
          <p>I am Xyrylle Maputol. I have just chosen to get into software engineering as the path I would like to take to continue my education after high school. </p>
          <a 
            href="/assets/resume.pdf" 
            download="resume.pdf"
            className="resume-link"
          >
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}