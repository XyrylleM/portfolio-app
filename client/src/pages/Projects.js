/*
File name: Projects.js
Student's Name: Xyrylle Maputol
Course: COMP229 - Web Application Development
StudentID: 301362512
Date: August 1, 2025
*/

export default function Projects() {
  const projects = [
    {
      id: 0,
      title: "I have broken my own project so I have removed stuff to priortize making it functional again."
    },
    {
      id: 1,
      title: "Project1",
      description: "This is a placeholder for project 1 description as details have been removed by me. It",
      role: "Role is not specified",
      outcome: "This is a placeholder for project 1 outcome as details have been removed by me."
    },
    {
      id: 2,
      title: "Project 2",
      description: "This is a placeholder for project 2 description as details have been removed by me. 2025",
      role: "Role is not specified",
      outcome: "This is a placeholder for project 2 outcome as details have been removed by me."
    },
    {
      id: 3,
      title: "Project 3",
      description: "This is a placeholder for project 3 description as details have been removed by me. 2025",
      role: "Role is not specified",
      outcome: "This is a placeholder for project 3 outcome as details have been removed by me."
    }
  ];

  return (
    <div className="page projects">
      <h1>My Projects</h1>
      <div className="project-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-image">Image Placeholder</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p><strong>Role:</strong> {project.role}</p>
            <p><strong>Outcome:</strong> {project.outcome}</p>
          </div>
        ))}
      </div>
    </div>
  );
}