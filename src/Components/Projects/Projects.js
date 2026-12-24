import React from 'react';
import { Link } from '@heroui/react';
import ProjectTile from '../ProjectTile/ProjectTile';
import SectionHeading from '../SectionHeading/SectionHeading';
import projectsConfig from '../../config/projects.json';

function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-8 sm:py-28 lg:px-8 lg:py-32">
        <SectionHeading>Featured Projects</SectionHeading>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {projectsConfig.projects.map((project) => (
            <ProjectTile key={project.id} {...project} />
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:mt-16">
          <Link
            href="https://github.com/saminahsan?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium sm:text-base"
          >
            More projects available at my GitHub
            <Link.Icon aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Projects;
