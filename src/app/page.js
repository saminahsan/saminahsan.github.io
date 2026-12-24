import fs from 'node:fs';
import path from 'node:path';
import App from '../App';
import { parseBibtex } from '../Components/Research/parseBibtex';

export default function Page() {
  const bibPath = path.join(
    process.cwd(),
    'src',
    'config',
    'research.bib'
  );
  const bibContent = fs.existsSync(bibPath)
    ? fs.readFileSync(bibPath, 'utf8')
    : '';
  const researchItems = parseBibtex(bibContent);

  return <App researchItems={researchItems} />;
}
