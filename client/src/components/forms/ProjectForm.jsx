import { useState } from 'react';

export default function ProjectForm() {
  const [project, setProject] = useState({
    title: '',
    description: '',
    link: ''
  });

  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Project:', project);
    alert('Project submitted!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Project</h2>
      <input name="title" placeholder="Project Title" value={project.title} onChange={handleChange} required />
      <textarea name="description" placeholder="Description" value={project.description} onChange={handleChange} required />
      <input name="link" placeholder="Link to GitHub/Live Site" value={project.link} onChange={handleChange} />
      <button type="submit">Submit</button>
    </form>
  );
}
