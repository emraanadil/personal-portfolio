import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-background">
                <div className="gradient-sphere sphere-1"></div>
                <div className="gradient-sphere sphere-2"></div>
            </div>

            <div className="container hero-container">
                <div className="hero-content">
                    <p className="hero-subtitle animate-fade-in">Hi, my name is</p>
                    <h1 className="hero-title animate-fade-in delay-100">
                        Adil Imran Pintoo.<br />
                        <span className="text-gradient">Data-driven Dev & Cyber Enthusiast.</span>
                    </h1>
                    <p className="hero-description animate-fade-in delay-200">
                        Motivated IITD grad with a passion for Data Analysis, Cybersecurity, and solving challenging business problems.
                        Currently acting as a Full Stack Developer focusing on robust & secure modern web applications.
                    </p>

                    <div className="hero-cta animate-fade-in delay-300">
                        <a href="#projects" className="btn btn-primary">
                            View Work <ArrowRight size={18} />
                        </a>
                        <a href="https://drive.google.com/file/d/1Gk6WqSzaNrymCgSIxYARIrhuYJPdqkc6/view?usp=sharing" target="_blank" rel="noreferrer" className="btn btn-secondary">
                            View Resume
                        </a>
                    </div>
                </div>

                <div className="hero-image-container animate-fade-in delay-300">
                    <div className="hero-image-wrapper">
                        <div className="hero-image-placeholder">
                            <span>AIP</span>
                        </div>
                        {/* Optional: Replace with actual image */}
                        {/* <img src="/my-image.jpg" alt="Emraan Adil" className="hero-image" /> */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
