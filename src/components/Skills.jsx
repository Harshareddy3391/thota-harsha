import React from 'react';

const skillData = [
  { label: 'HTML', value: 95 },
  { label: 'CSS', value: 92 },
  { label: 'JavaScript', value: 88 },
  { label: 'React', value: 86 },
  { label: 'Bootstrap', value: 90 },
  { label: 'Git & GitHub', value: 82 },
  { label: 'Docker Basics', value: 76 }
];

function Skills() {
  return (
    <section id="skills" className="section-section py-5 bg-soft">
      <div className="container">
        <div className="section-heading text-center mb-5" data-aos="fade-up">
          <span className="eyebrow">Skills</span>
          <h2>Core Frontend Capabilities</h2>
          <p>These are the technologies I use daily to build production-ready websites and apps.</p>
        </div>
        <div className="row gy-4">
          {skillData.map((skill) => (
            <div className="col-md-6 col-lg-4" key={skill.label} data-aos="fade-up" data-aos-delay="50">
              <div className="skill-card p-4 h-100">
                <h5 className="mb-3">{skill.label}</h5>
                <div className="progress rounded-pill mb-2">
                  <div className="progress-bar" role="progressbar" style={{ width: `${skill.value}%` }} aria-valuenow={skill.value} aria-valuemin="0" aria-valuemax="100">
                    {skill.value}%
                  </div>
                </div>
                <p className="mb-0 text-muted">Strong experience in modern frontend workflows and responsive implementations.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
