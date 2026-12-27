import fs from 'node:fs';
import path from 'node:path';
import PortfolioShell from '@/components/layout/PortfolioShell';
import About from '@/components/sections/About';
import Research from '@/components/sections/Research';
import Experiences from '@/components/sections/Experiences';
import Projects from '@/components/sections/Projects';
import Hobbies from '@/components/sections/Hobbies';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';
import { parseBibtex } from '@/lib/parseBibtex';

export default function Page() {
  const bibPath = path.join(
    process.cwd(),
    'src',
    'content',
    'research.bib'
  );
  const bibContent = fs.existsSync(bibPath)
    ? fs.readFileSync(bibPath, 'utf8')
    : '';
  const researchItems = parseBibtex(bibContent);

  return (
    <PortfolioShell>
      <About />
      <Research items={researchItems} />
      <Experiences />
      <Skills />
      {/* <Projects /> */}
      <Hobbies />
      <Contact />
    </PortfolioShell>
  );
}
