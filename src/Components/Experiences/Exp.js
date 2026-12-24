import React from 'react';
import academicItems from '../../config/academicExperience.json';
import industryItems from '../../config/industryExperience.json';
import educationItems from '../../config/education.json';
import achievementConfig from '../../config/achievements.json';
import TimelineSection from '../Timeline/TimelineSection';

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
