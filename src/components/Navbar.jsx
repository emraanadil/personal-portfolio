import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Twitter } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ isScrolled }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <a href="#home" className="logo">
                    <span className="text-gradient">&lt;AIP /&gt;</span>
                </a>

                {/* Desktop Nav */}
                <nav className="desktop-nav">
                    <ul className="nav-links">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a href={link.href}>{link.name}</a>
                            </li>
                        ))}
                    </ul>
                    <div className="social-links">
                        <a href="https://github.com/emraanadil" target="_blank" rel="noreferrer"><Github size={20} /></a>
                        <a href="https://linkedin.com/in/emraanadil" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
                    </div>
                </nav>

                {/* Mobile menu toggle */}
                <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <div className={`mobile-nav ${isOpen ? 'open' : ''}`}>
                <ul className="mobile-nav-links">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href} onClick={() => setIsOpen(false)}>{link.name}</a>
                        </li>
                    ))}
                    <div className="mobile-socials">
                        <a href="https://github.com/emraanadil" target="_blank" rel="noreferrer"><Github size={24} /></a>
                        <a href="https://linkedin.com/in/emraanadil" target="_blank" rel="noreferrer"><Linkedin size={24} /></a>
                    </div>
                </ul>
            </div>
        </header>
    );
};

export default Navbar;
