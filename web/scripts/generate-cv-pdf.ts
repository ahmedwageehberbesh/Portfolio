import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import PDFDocument from 'pdfkit';

import { atsCv } from '../src/content/cv.ts';
import { profile } from '../src/content/profile.ts';

/*
 * ATS-safe layout: one column, real text in reading order, standard fonts,
 * no tables, icons, images, headers or footers. Color is decoration only.
 */
const outFile = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '../public/cv',
  atsCv.fileName,
);

const MARGIN_X = 50;
const MARGIN_Y = 42;
const SIZE = 10;
const INK = '#1b1f4b';
const TEXT = '#1f2233';
const MUTED = '#4c517b';
/*
 * Any word spacing makes PDFKit write each word separately. Without it, kerning
 * can shrink a space so much that some readers join two words together.
 */
const WORDS = { wordSpacing: 0.2 };
const REGULAR = 'Helvetica';
const BOLD = 'Helvetica-Bold';

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: MARGIN_Y, bottom: MARGIN_Y, left: MARGIN_X, right: MARGIN_X },
  lang: 'en',
  displayTitle: true,
  info: {
    Title: `${profile.name} - ${profile.professionalTitle} - CV`,
    Author: profile.name,
    Subject: 'Curriculum Vitae',
    Keywords: atsCv.skills.map(([, items]) => items).join(', '),
  },
});
let pages = 1;
doc.on('pageAdded', () => {
  pages += 1;
});

const width = doc.page.width - MARGIN_X * 2;

function line(text: string, { font = REGULAR, size = SIZE, color = TEXT } = {}) {
  doc.font(font).fontSize(size).fillColor(color).text(text, MARGIN_X, doc.y, { width, lineGap: 2, ...WORDS });
}

function section(title: string) {
  doc.y += 9;
  line(title, { font: BOLD, size: 12.5, color: INK });
  doc
    .strokeColor(INK)
    .lineWidth(0.8)
    .moveTo(MARGIN_X, doc.y)
    .lineTo(MARGIN_X + width, doc.y)
    .stroke();
  doc.y += 5;
}

function labelled(label: string, text: string) {
  doc
    .font(BOLD)
    .fontSize(SIZE)
    .fillColor(TEXT)
    .text(`${label}: `, MARGIN_X, doc.y, { width, lineGap: 2.5, continued: true, ...WORDS })
    .font(REGULAR)
    .text(text);
}

function bullet(text: string) {
  const indent = 12;
  const y = doc.y;
  doc.font(REGULAR).fontSize(SIZE).fillColor(TEXT);
  doc.text('•', MARGIN_X + 2, y, { lineBreak: false });
  doc.text(text, MARGIN_X + indent, y, { width: width - indent, lineGap: 2, ...WORDS });
}

/** Written as one text so the separators keep their spaces; links are laid on top. */
function contactLine(items: { text: string; link?: string }[]) {
  const separator = ' | ';
  const y = doc.y;
  line(items.map((item) => item.text).join(separator), { color: MUTED });
  const height = doc.y - y;
  let x = MARGIN_X;
  for (const { text, link } of items) {
    const itemWidth = doc.widthOfString(text, WORDS);
    if (link) doc.link(x, y, itemWidth, height, link);
    x += itemWidth + doc.widthOfString(separator, WORDS);
  }
}

function entries(items: typeof atsCv.experience) {
  items.forEach((item, i) => {
    if (i > 0) doc.y += 6;
    line(item.title, { font: BOLD, size: 11 });
    line(`${item.detail} | ${item.dates}`, { color: MUTED });
    labelled('Technologies', item.technologies);
    doc.y += 1;
    item.bullets.forEach(bullet);
  });
}

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

fs.mkdirSync(path.dirname(outFile), { recursive: true });
doc.pipe(fs.createWriteStream(outFile));

line(profile.name, { font: BOLD, size: 23, color: INK });
line(profile.professionalTitle, { size: 12.5, color: MUTED });
doc.y += 3;
contactLine([
  { text: profile.location },
  ...(atsCv.phone ? [{ text: atsCv.phone, link: `tel:${atsCv.phone.replace(/\s/g, '')}` }] : []),
  { text: profile.email, link: `mailto:${profile.email}` },
]);
contactLine([
  { text: bare(profile.linkedin), link: profile.linkedin },
  { text: bare(profile.github), link: profile.github },
]);

section('Summary');
line(atsCv.summary);

section('Skills');
for (const [label, items] of atsCv.skills) labelled(label!, items!);

section('Experience');
entries(atsCv.experience);

section('Projects');
entries(atsCv.projects);

section('Education');
for (const entry of atsCv.education) {
  line(entry.title, { font: BOLD });
  line(entry.detail, { color: MUTED });
}

section('Certifications and Training');
atsCv.certifications.forEach(bullet);

const bottom = Math.round(doc.page.height - MARGIN_Y - doc.y);
doc.end();

console.log(`Wrote ${outFile} (${pages} page${pages === 1 ? '' : 's'}, ${bottom}pt free)`);
if (pages > 1) console.warn('The CV no longer fits on one page. Shorten src/content/cv.ts.');
