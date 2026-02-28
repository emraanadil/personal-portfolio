import React from 'react';
import { Github, Linkedin, Twitter, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="logo-text text-gradient">&lt;AIP /&gt;</span>
                        <p className="footer-desc">
                            Building digital experiences that combine beautiful design with elegant engineering.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-socials">
                        <h3>Connect</h3>
                        <div className="social-icons">
                            <a href="https://github.com/emraanadil" target="_blank" rel="noreferrer" aria-label="GitHub">
                                <Github size={22} />
                            </a>
                            <a href="https://linkedin.com/in/emraanadil" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                <Linkedin size={22} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        &copy; {new Date().getFullYear()} Adil Imran Pintoo. Built with React.
                    </p>
                    <p className="made-with">
                        Made with <Heart size={14} className="heart-icon" /> & Coffee
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
