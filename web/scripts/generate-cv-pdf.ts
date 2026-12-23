import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import PDFDocument from 'pdfkit';

type PdfDoc = InstanceType<typeof PDFDocument>;

import { atsCv } from '../src/content/cv.ts';
import { profile } from '../src/content/profile.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '../public/cv');
const outFile = path.join(outDir, atsCv.fileName);

const PAGE_MARGIN = 54;
const BODY_SIZE = 10.5;
const SECTION_SIZE = 11.5;
const NAME_SIZE = 16;
const TITLE_SIZE = 11;

function sectionHeading(doc: PdfDoc, title: string) {
  doc.moveDown(0.6);
  doc.font('Helvetica-Bold').fontSize(SECTION_SIZE).fillColor('#111111').text(title.toUpperCase());
  doc.moveDown(0.25);
  doc
    .strokeColor('#cccccc')
    .lineWidth(0.5)
    .moveTo(PAGE_MARGIN, doc.y)
    .lineTo(doc.page.width - PAGE_MARGIN, doc.y)
    .stroke();
  doc.moveDown(0.35);
}

function body(doc: PdfDoc, text: string) {
  doc.font('Helvetica').fontSize(BODY_SIZE).fillColor('#222222').text(text, {
    align: 'left',
    lineGap: 2,
  });
}

function bullets(doc: PdfDoc, items: readonly string[]) {
  for (const item of items) {
    doc.font('Helvetica').fontSize(BODY_SIZE).fillColor('#222222').text(`• ${item}`, {
      indent: 12,
      lineGap: 2,
    });
  }
}

fs.mkdirSync(outDir, { recursive: true });

const doc = new PDFDocument({
  size: 'LETTER',
  margins: { top: PAGE_MARGIN, bottom: PAGE_MARGIN, left: PAGE_MARGIN, right: PAGE_MARGIN },
  info: {
    Title: `${profile.name} — CV`,
    Author: profile.name,
    Subject: 'Resume',
  },
});

doc.pipe(fs.createWriteStream(outFile));

doc.font('Helvetica-Bold').fontSize(NAME_SIZE).fillColor('#000000').text(profile.name);
doc.moveDown(0.15);
doc.font('Helvetica').fontSize(TITLE_SIZE).fillColor('#333333').text(profile.professionalTitle);
doc.moveDown(0.35);

const contactParts = [
  profile.location,
  profile.email,
  profile.linkedin.replace(/^https?:\/\//, ''),
  profile.github.replace(/^https?:\/\//, ''),
].filter(Boolean);
body(doc, contactParts.join(' | '));

sectionHeading(doc, 'Professional Summary');
body(doc, atsCv.summary);

sectionHeading(doc, 'Technical Skills');
for (const line of atsCv.skills) {
  body(doc, line);
  doc.moveDown(0.15);
}

sectionHeading(doc, 'Certifications');
bullets(doc, atsCv.certifications);

sectionHeading(doc, 'Selected Projects');
for (const project of atsCv.projects) {
  doc.font('Helvetica-Bold').fontSize(BODY_SIZE).fillColor('#111111').text(project.name);
  doc.moveDown(0.1);
  doc.font('Helvetica-Oblique').fontSize(BODY_SIZE).fillColor('#444444').text(project.line);
  doc.moveDown(0.15);
  bullets(doc, project.bullets);
  doc.moveDown(0.25);
}

sectionHeading(doc, 'Education');
for (const entry of atsCv.education) {
  doc.font('Helvetica-Bold').fontSize(BODY_SIZE).fillColor('#111111').text(entry.heading);
  doc.font('Helvetica').fontSize(BODY_SIZE).fillColor('#444444').text(entry.meta);
  doc.moveDown(0.2);
}

sectionHeading(doc, 'Continuous Learning');
body(doc, atsCv.learning);

doc.end();

console.log(`Wrote ATS CV: ${outFile}`);