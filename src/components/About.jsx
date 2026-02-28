import React from 'react';
import { Code, Terminal, Database, Layout } from 'lucide-react';
import './About.css';

const About = () => {
    const skills = [
        { name: 'Competencies', icon: <Terminal className="skill-icon" />, items: ['Data Structures (DSA)', 'Data Analysis', 'Penetration Testing', 'IT Support'] },
        { name: 'Languages', icon: <Code className="skill-icon" />, items: ['C/C++', 'Python', 'Java', 'JavaScript', 'HTML/CSS'] },
        { name: 'Systems & Net', icon: <Database className="skill-icon" />, items: ['Kali Linux', 'Ubuntu', 'Windows', 'Network Security'] },
        { name: 'Frameworks', icon: <Layout className="skill-icon" />, items: ['Django', 'React.js', 'Bootstrap'] },
    ];

    return (
        <section id="about" className="section about-section">
            <div className="container">
                <h2 className="section-title">
                    About <span className="text-gradient">Me</span>
                </h2>

                <div className="about-content">
                    <div className="about-text-wrapper">
                        <p className="about-text">
                            Hello! I'm Adil Imran Pintoo, a motivated and tech-savvy IITD grad eager to explore new opportunities in the tech industry.
                            I have a strong passion for analysing large datasets, extracting meaningful insights, and solving business challenges through data-driven decisions.
                        </p>
                        <p className="about-text">
                            My expertise lies in Data Analysis, Cybersecurity and IT support, where I hold industry-recognised certifications as an IBM-certified Cybersecurity Analyst and a Google-certified IT Support Specialist.
                            Additionally, I am a self-taught Ethical Hacker with a keen interest in penetration testing and network security.
                        </p>
                        <p className="about-text">
                            Beyond work, I am constantly upskilling through certifications and enjoy reading books on human history and non-fiction.
                            I also love meeting new people and sharing life experiences over a cup of coffee.
                        </p>
                    </div>

                    <div className="skills-container">
                        <h3>Technical Expertise</h3>
                        <div className="skills-grid">
                            {skills.map((skillGroup, index) => (
                                <div key={index} className="skill-card">
                                    <div className="skill-header">
                                        {skillGroup.icon}
                                        <h4>{skillGroup.name}</h4>
                                    </div>
                                    <ul className="skill-list">
                                        {skillGroup.items.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
