import React from 'react';
import { Chip, Typography } from '@heroui/react';
import SectionHeading from '../SectionHeading/SectionHeading';
import skillsConfig from '../../config/skills.json';

function SubsectionHeading({ children }) {
  return (
    <div className="mb-7 border-y border-separator/80 py-4 sm:mb-9 sm:py-5">
      <Typography
        type="h3"
        weight="semibold"
        className="font-display text-sm leading-none tracking-tight text-foreground sm:text-base"
      >
        {children}
      </Typography>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-8 sm:py-28 lg:px-8 lg:py-32">
        <SectionHeading>Skills</SectionHeading>

        <div className="flex flex-col gap-16 sm:gap-20">
          {skillsConfig.subsections.map((subsection) => (
            <div key={subsection.id}>
              <SubsectionHeading>{subsection.title}</SubsectionHeading>

              <dl className="divide-y divide-separator/60">
                {subsection.categories.map((category) => (
                  <div
                    key={category.id}
                    className="flex flex-col gap-3 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:gap-6"
                  >
                    <dt className="shrink-0 text-xs font-semibold uppercase tracking-wider text-muted sm:w-48 sm:pt-1.5">
                      {category.name}
                    </dt>
                    <dd className="flex flex-1 flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Chip key={skill} size="sm" variant="soft" color="default">
                          {skill}
                        </Chip>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
