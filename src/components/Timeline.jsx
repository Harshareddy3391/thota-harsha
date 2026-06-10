import React from 'react';

const timelineItems = [
  {
    year: '2025',
    title: 'Frontend Developer Intern',
    description: 'Built marketing pages, UI components, and responsive layouts for SaaS products.'
  },
  {
    year: '2024',
    title: 'Freelance Web Projects',
    description: 'Delivered polished websites and custom landing pages for small businesses.'
  },
  {
    year: '2023',
    title: 'Computer Science Graduate',
    description: 'Graduated with experience in web development, UI design, and collaborative workflows.'
  }
];

function Timeline() {
  return (
    <section id="timeline" className="section-section py-5">
      <div className="container">
        <div className="section-heading text-center mb-5" data-aos="fade-up">
          <span className="eyebrow">Experience</span>
          <h2>Education & Experience</h2>
        </div>
        <div className="timeline">
          {timelineItems.map((item, index) => (
            <div className="timeline-item" key={item.year} data-aos="fade-up" data-aos-delay={index * 80}>
              <div className="timeline-dot" />
              <div className="timeline-content glass-card p-4">
                <span className="text-primary fw-semibold">{item.year}</span>
                <h5 className="mt-2">{item.title}</h5>
                <p className="mb-0 text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
