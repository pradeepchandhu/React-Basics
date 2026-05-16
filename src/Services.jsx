import React from "react";

const services = [
  {
    title: "Engine Repairs",
    icon: "bi-gear",
    desc: "Expert engine diagnostics and repair services to keep your systems running smoothly."
  },
  {
    title: "Electrical",
    icon: "bi-lightning",
    desc: "Safe and reliable electrical installations, wiring, and maintenance solutions."
  },
  {
    title: "Plumbing",
    icon: "bi-water",
    desc: "Professional plumbing services for leaks, installations, and pipe maintenance."
  },
  {
    title: "Repair House",
    icon: "bi-wrench",
    desc: "Complete home repair solutions covering all essential maintenance needs."
  },
  {
    title: "Wall Paint",
    icon: "bi-brush",
    desc: "High-quality wall painting services for a fresh and modern look."
  },
  {
    title: "Home Maintenance",
    icon: "bi-house",
    desc: "Regular maintenance services to keep your home in perfect condition."
  },
  {
    title: "Installation",
    icon: "bi-hammer",
    desc: "Professional installation services for appliances and fixtures."
  },
  {
    title: "Garden Repairs",
    icon: "bi-tree",
    desc: "Garden care and repair services to maintain a healthy outdoor space."
  }
];

function Services() {
  return (
    <div className="container py-5">
      <div className="row g-4">
        {services.map((service, index) => (
          <div key={index} className="col-12 col-sm-6 col-lg-3">
            <div
              className={`card h-100 text-center `}
            >
              <div className="card-body">
                <i
                  className={`bi ${service.icon} fs-1 mb-3`}
                ></i>

                <h5 className="card-title">{service.title}</h5>

                <p className="card-text">{service.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;