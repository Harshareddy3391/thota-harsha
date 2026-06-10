import React from 'react';

function About() {
  return (
    <section id="about" className="section-section py-5">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-lg-5" data-aos="fade-up">
            <div className="glass-card p-4 h-100">
              <h2 className="mb-3">About Me</h2>
              <p>
                I am a passionate frontend developer specializing in building polished, accessible interfaces. My goal is to create engaging digital experiences with attention to performance, usability, and modern styling.
              </p>
              <p>
                I enjoy collaborating on ambitious projects, learning new UI patterns, and turning design concepts into maintainable code.
              </p>
            </div>
          </div>
          <div className="col-lg-7" data-aos="fade-up" data-aos-delay="100">
            <div className="row g-4">
              <div className="col-md-6">
                <div className="glass-card p-4 h-100">
                  <h3>Career Goals</h3>
                  <p>Create accessible web apps that feel fast, intuitive, and delightful on any device.</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="glass-card p-4 h-100">
                  <h3>Passion</h3>
                  <p>I love turning design systems into reusable React components with pixel-perfect detail.</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="glass-card p-4 h-100">
                  <h3>Process</h3>
                  <p>I combine Bootstrap layout, custom CSS, and animation libraries for smooth user journeys.</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="glass-card p-4 h-100">
                  <h3>Technologies</h3>
                  <p>HTML5, CSS3, JavaScript, React, Bootstrap, Git, GitHub, Docker, AOS, Framer Motion.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
