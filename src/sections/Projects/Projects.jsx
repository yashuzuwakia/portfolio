import React, { useState } from 'react';
import { projects } from 'data';
import { Reveal, SectionHeading } from 'components/ui';
import ProjectCard from './ProjectCard';
import styles from './Projects.module.css';

const filters = {
  Featured: { title: 'Featured projects', matches: (project) => project.featured },
  'API projects': { title: 'API projects', matches: (project) => !project.featured },
  All: { title: 'All projects', matches: () => true },
};

export default function Projects() {
  const [filter, setFilter] = useState('Featured');
  const visible = projects.filter(filters[filter].matches);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className={styles.header}>
          <SectionHeading
            eyebrow="Selected work"
            title={filters[filter].title}
            subtitle="Explore the live demos, source code and design decisions."
          />
          <Reveal className={styles.filters} role="group" aria-label="Filter projects">
            {Object.keys(filters).map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                className={`${styles.filter} ${filter === category ? styles.filterActive : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </Reveal>
        </div>

        <div className={styles.grid}>
          {visible.map((project, index) => (
            <Reveal key={project.id} delay={index * 100}>
              <ProjectCard project={project} index={projects.indexOf(project)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
