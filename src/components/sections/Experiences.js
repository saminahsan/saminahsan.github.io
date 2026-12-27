import React from 'react';
import academicItems from '@/content/academicExperience.json';
import industryItems from '@/content/industryExperience.json';
import educationItems from '@/content/education.json';
import achievementConfig from '@/content/achievements.json';
import TimelineSection from '@/components/ui/TimelineSection';

const achievementSubsections = [
  {
    id: 'awards',
    title: 'Academic Awards',
    items: achievementConfig.awards ?? [],
  },
  {
    id: 'competitions',
    title: 'Competitions & Professional Awards',
    items: achievementConfig.competitions ?? [],
  },
];

function Exp() {
  return (
    <>
      <TimelineSection
        id="academic"
        title="Academic Experience"
        items={academicItems}
      />
      <TimelineSection
        id="industry"
        title="Industry Experience"
        items={industryItems}
      />
      <TimelineSection id="education" title="Education" items={educationItems} />
      <TimelineSection
        id="achievements"
        title="Achievements"
        subsections={achievementSubsections}
      />
    </>
  );
}

export default Exp;
