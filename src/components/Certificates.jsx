import React from 'react';
import certificates from '../data/certificates';

function Certificates() {
  return (
    <section id="certificates" className="section-section py-5 bg-soft">
      <div className="container">
        <div className="section-heading text-center mb-5" data-aos="fade-up">
          <span className="eyebrow">Certificates</span>
          <h2>Professional Certifications</h2>
          <p>Recognized accomplishments from hands-on learning and skill-building.</p>
        </div>
        <div className="row g-4">
          {certificates.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.id} data-aos="fade-up" data-aos-delay="80">
              <div className="certificate-card p-4 h-100">
                <img src={item.image} alt={item.title} className="img-fluid rounded mb-3" />
                <h5>{item.title}</h5>
                <p className="mb-1 text-muted">{item.provider}</p>
                <span className="badge bg-primary">{item.year}</span>
                <div className="mt-3">
                  <a href={item.link} target="_blank" rel="noreferrer" className="text-decoration-none">View Certificate</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
