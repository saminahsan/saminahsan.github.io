const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const MONTH_FULL_NAMES = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
];

const MONTH_MAP = MONTH_NAMES.reduce((map, name, index) => {
  map[name.toLowerCase()] = name;
  map[MONTH_FULL_NAMES[index]] = name;
  map[String(index + 1)] = name;
  map[String(index + 1).padStart(2, '0')] = name;
  return map;
}, { sept: 'Sep' });

const TYPE_LABELS = {
  inproceedings: 'Conference Paper',
  conference: 'Conference Paper',
  article: 'Journal Article',
  book: 'Book',
  incollection: 'Book Chapter',
  inbook: 'Book Chapter',
  phdthesis: 'PhD Thesis',
  mastersthesis: "Master's Thesis",
  techreport: 'Technical Report',
  preprint: 'Preprint',
  unpublished: 'Unpublished',
  misc: 'Publication',
};

function cleanText(value) {
  if (!value) return '';

  let text = String(value);
  text = text.replace(/\\([&%$#_{}])/g, '$1');
  text = text.replace(/~/g, ' ');
  text = text.replace(/---/g, '—').replace(/--/g, '–');

  for (let pass = 0; pass < 3; pass++) {
    const next = text.replace(
      /\\(?:textit|textbf|emph|textrm|texttt|textsc|mathrm|text|url)\s*\{([^{}]*)\}/g,
      '$1'
    );
    if (next === text) break;
    text = next;
  }

  text = text.replace(/\\[A-Za-z]+\s*/g, '');
  text = text.replace(/[{}]/g, '');
  return text.replace(/\s+/g, ' ').trim();
}

function findClosing(text, openIndex, openChar, closeChar) {
  let depth = 0;
  let inQuotes = false;

  for (let i = openIndex; i < text.length; i++) {
    const ch = text[i];

    if (ch === '"' && text[i - 1] !== '\\') {
      inQuotes = !inQuotes;
      continue;
    }
    if (inQuotes) continue;

    if (ch === openChar) {
      depth++;
    } else if (ch === closeChar) {
      depth--;
      if (depth === 0) return i;
    }
  }

  return -1;
}

function findTopLevelComma(text) {
  let depth = 0;
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (ch === '"' && text[i - 1] !== '\\') {
      inQuotes = !inQuotes;
      continue;
    }
    if (inQuotes) continue;

    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
    } else if (ch === ',' && depth === 0) {
      return i;
    }
  }

  return -1;
}

function parseFields(body, start) {
  const fields = {};
  let pos = start;

  while (pos < body.length) {
    while (pos < body.length && /[\s,]/.test(body[pos])) pos++;
    if (pos >= body.length) break;

    const nameMatch = /^([A-Za-z][A-Za-z0-9_-]*)\s*=\s*/.exec(body.slice(pos));
    if (!nameMatch) {
      pos++;
      continue;
    }

    const name = nameMatch[1].toLowerCase();
    pos += nameMatch[0].length;
    if (pos >= body.length) break;

    let value = '';

    if (body[pos] === '{') {
      const end = findClosing(body, pos, '{', '}');
      const closeIndex = end === -1 ? body.length : end;
      value = body.slice(pos + 1, closeIndex);
      pos = closeIndex + 1;
    } else if (body[pos] === '"') {
      let end = pos + 1;
      let depth = 0;

      while (end < body.length) {
        const ch = body[end];
        if (ch === '{') depth++;
        else if (ch === '}') depth--;
        else if (ch === '"' && depth === 0 && body[end - 1] !== '\\') break;
        end++;
      }

      value = body.slice(pos + 1, end);
      pos = Math.min(end + 1, body.length);
    } else {
      let end = pos;
      while (end < body.length && !/[,\n\r]/.test(body[end])) end++;
      value = body.slice(pos, end).trim();
      pos = end;
    }

    fields[name] = value.trim();
  }

  return fields;
}

function parseAuthors(raw) {
  const text = cleanText(raw);
  if (!text) return [];

  return text
    .split(/\s+and\s+/i)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((name) => {
      const commaIndex = name.indexOf(',');
      if (commaIndex === -1) return name;
      const last = name.slice(0, commaIndex).trim();
      const first = name.slice(commaIndex + 1).trim();
      return `${first} ${last}`.trim();
    })
    .filter(Boolean);
}

function getTypeLabel(entryType, fields) {
  const explicit = cleanText(fields.type || fields.entrysubtype || '');
  if (explicit) return explicit;

  const normalized = entryType.toLowerCase().replace(/[^a-z]/g, '');
  if (TYPE_LABELS[normalized]) return TYPE_LABELS[normalized];

  return entryType.charAt(0).toUpperCase() + entryType.slice(1);
}

function formatPeriod(fields) {
  let year = cleanText(fields.year || '');
  let month = cleanText(fields.month || '');

  if ((!year || !month) && fields.date) {
    const date = cleanText(fields.date);
    const match = /^(\d{4})(?:-(\d{1,2}))?/.exec(date);
    if (match) {
      if (!year) year = match[1];
      if (!month && match[2]) month = match[2];
    }
  }

  if (month) {
    const normalized = month.toLowerCase().replace(/[.,]/g, '').trim();
    if (MONTH_MAP[normalized]) {
      month = MONTH_MAP[normalized];
    } else if (/^\d{1,2}$/.test(normalized)) {
      month = MONTH_NAMES[Number(normalized) - 1] || month;
    }
  }

  if (month && year) return `${month} ${year}`;
  return year || month || '';
}

function getVenue(fields) {
  return cleanText(
    fields.booktitle ||
      fields.journal ||
      fields.journaltitle ||
      fields.school ||
      fields.institution ||
      fields.organization ||
      fields.howpublished ||
      fields.archiveprefix ||
      fields.eprinttype ||
      ''
  );
}

function getPublisher(fields) {
  return cleanText(fields.publisher || '');
}

function parseKeywords(raw) {
  const text = cleanText(raw);
  if (!text) return [];

  return text
    .split(/[,;]+/)
    .map((keyword) => keyword.trim())
    .filter(Boolean);
}

function createItem(key, entryType, fields, index) {
  const title = cleanText(fields.title || '');
  if (!title) return null;

  const venue = getVenue(fields);
  const publisher = getPublisher(fields);
  const doi = cleanText(fields.doi || '');
  const url = cleanText(fields.url || '');

  let link = '';
  let linkLabel = '';
  if (doi) {
    link = /^https?:\/\//i.test(doi) ? doi : `https://doi.org/${doi}`;
    linkLabel = 'DOI';
  } else if (url) {
    link = url;
    linkLabel = 'URL';
  }

  return {
    id: key || `research-${index + 1}`,
    title,
    authors: parseAuthors(fields.author || ''),
    organization: venue || null,
    publisher: publisher || null,
    keywords: parseKeywords(fields.keywords || fields.keyword || ''),
    meta: getTypeLabel(entryType, fields),
    period: formatPeriod(fields),
    link: link || null,
    linkLabel: link ? linkLabel : null,
  };
}

export function parseBibtex(source) {
  if (!source) return [];

  const input = source.replace(/^\s*%.*$/gm, '');
  const entries = [];
  let pos = 0;
  let index = 0;

  while (pos < input.length) {
    const atIndex = input.indexOf('@', pos);
    if (atIndex === -1) break;

    const typeMatch = /^@\s*([A-Za-z]+)\s*/.exec(input.slice(atIndex));
    if (!typeMatch) {
      pos = atIndex + 1;
      continue;
    }

    const entryType = typeMatch[1].toLowerCase();
    const openIndex = atIndex + typeMatch[0].length;
    const openChar = input[openIndex];

    if (openChar !== '{' && openChar !== '(') {
      pos = atIndex + 1;
      continue;
    }

    const closeChar = openChar === '{' ? '}' : ')';
    const closeIndex = findClosing(input, openIndex, openChar, closeChar);
    if (closeIndex === -1) break;

    if (['comment', 'preamble', 'string'].includes(entryType)) {
      pos = closeIndex + 1;
      continue;
    }

    const body = input.slice(openIndex + 1, closeIndex);
    const commaIndex = findTopLevelComma(body);
    const key = (commaIndex === -1 ? body : body.slice(0, commaIndex)).trim();
    const fields = commaIndex === -1 ? {} : parseFields(body, commaIndex + 1);
    const item = createItem(key, entryType, fields, index);

    if (item) entries.push(item);
    index++;
    pos = closeIndex + 1;
  }

  return entries;
}
