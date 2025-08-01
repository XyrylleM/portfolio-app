/*
File name: Services.js
Student's Name: Xyrylle Maputol
Course: COMP229 - Web Application Development
StudentID: 301362512
Date: August 1, 2025
*/

export default function Services() {
  const services = [
    {
      title: "Web Development",
      description: "Custom websites and web applications"
    },
    {
      title: "Mobile Apps",
      description: "iOS and Android development"
    },
    {
      title: "Graphic Design",
      description: "Graphic design services for branding and marketing"
    }
  ];

  return (
    <div className="page services">
      <h1>My Services</h1>
      <div className="services-list">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">Icon</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}