import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

function Hero() {
  return (
    <section id="home" className="hero-section position-relative py-5">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6" data-aos="fade-right">
            <div className="hero-card p-4">
              <span className="eyebrow mb-3">Frontend Developer</span>
              <h1 className="display-5 fw-bold">Hello, I’m Alex Drew.</h1>
              <p className="lead text-muted mb-4">
                I build elegant, responsive interfaces with React and Bootstrap. I focus on performance, accessibility, and user-centered design.
              </p>
              <div className="d-flex flex-wrap gap-3 mb-4">
                <a className="btn btn-primary btn-lg" href="#contact">Hire Me</a>
                <a className="btn btn-outline-light btn-lg" href="/assets/resume.pdf" download>
                  Download Resume
                </a>
              </div>
              <div className="social-links d-flex gap-3">
                <a href="https://github.com/your-username" target="_blank" rel="noreferrer"><FaGithub /></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
              </div>
            </div>
          </div>
          <div className="col-lg-6 text-center" data-aos="fade-left">
            <motion.div
              className="hero-avatar mx-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <img src="/assets/profile.svg" alt="Profile" className="img-fluid rounded-circle shadow-lg" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
