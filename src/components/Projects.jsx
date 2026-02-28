import React from 'react';
import { ExternalLink, Github, Folder } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'A full-stack e-commerce solution with user authentication, payment processing via Stripe, and an admin dashboard for inventory management.',
            tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            github: '#',
            external: '#'
        },
        {
            title: 'AI Content Generator',
            description: 'An AI-powered tool that helps creators generate content ideas, outlines, and full drafts using OpenAI\'s GPT-4 API.',
            tags: ['Next.js', 'OpenAI', 'Tailwind CSS', 'PostgreSQL'],
            github: '#',
            external: '#'
        },
        {
            title: 'Real-time Chat App',
            description: 'A responsive real-time messaging application with private messaging, group channels, and file sharing capabilities.',
            tags: ['React', 'Socket.io', 'Express', 'Redis'],
            github: '#',
            external: '#'
        },
        {
            title: 'Task Management Dashboard',
            description: 'A drag-and-drop Kanban board application inspired by Trello, featuring collaborative boards and real-time updates.',
            tags: ['Vue 3', 'Firebase', 'Vuex', 'SCSS'],
            github: '#',
            external: '#'
        }
    ];

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <h2 className="section-title">
                    My <span className="text-gradient">Projects</span>
                </h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div className="project-card" key={index}>
                            <div className="project-header">
                                <div className="folder-icon">
                                    <Folder size={40} />
                                </div>
                                <div className="project-links">
                                    <a href={project.github} aria-label="GitHub Link" target="_blank" rel="noreferrer">
                                        <Github size={20} />
                                    </a>
                                    <a href={project.external} aria-label="External Link" target="_blank" rel="noreferrer">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>

                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.description}</p>

                            <ul className="project-tags">
                                {project.tags.map((tag, i) => (
                                    <li key={i}>{tag}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
