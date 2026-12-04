// Generează documente .docx din sursele Markdown ale proiectului.
// Rulare: node surse-md/build-docs.js  (din folderul proiectului)
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, ShadingType, AlignmentType, LevelFormat, Header, Footer, PageNumber,
  BorderStyle, TableLayoutType,
} = require('docx');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'documente');
const JOBS = [
  ['surse-md/plan-implementare.md', '01-plan-implementare.docx', 'Plan de implementare'],
  ['surse-md/riscuri-recomandari.md', '02-riscuri-si-recomandari.docx', 'Riscuri și recomandări'],
  ['surse-md/prompt-optimizat.md', '03-prompt-optimizat.docx', 'Prompt optimizat'],
  ['surse-md/checklist-pfa-pfi.md', '04-checklist-pfa-pfi.docx', 'Checklist cronologic PFA și PFI'],
  ['surse-md/trecere-pfa-srl.md', '05-trecere-pfa-srl.docx', 'Trecerea de la PFA la SRL'],
];

const FONT = 'Arial', MONO = 'Consolas';
const GREEN = '00785A', AMBER = 'A14E00', INK = '1A1F1C', LIGHT = 'E6F4EE', CODEBG = 'F3F4F2';
const CONTENT_W = 11906 - 2 * 1134; // A4 cu margini de 2 cm

// Text inline: **bold**, `code`, [de confirmat: ...]
function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*\[de confirmat[^\]]*\]\*\*|\[de confirmat[^\]]*\]|\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.includes('[de confirmat')) out.push(new TextRun({ text: t.replace(/\*\*/g, ''), ...base, bold: true, color: AMBER }));
    else if (t.startsWith('**')) out.push(new TextRun({ text: t.slice(2, -2), ...base, bold: true }));
    else out.push(new TextRun({ text: t.slice(1, -1), ...base, font: MONO }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out.length ? out : [new TextRun({ text: '', ...base })];
}

function cells(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(s => s.trim());
}

function table(rows) {
  const n = rows[0].length;
  const len = Array.from({ length: n }, (_, c) =>
    Math.min(60, Math.max(9, ...rows.map(r => (r[c] || '').replace(/\*\*/g, '').length))));
  const total = len.reduce((a, b) => a + b, 0);
  const widths = len.map(l => Math.floor(CONTENT_W * l / total));
  widths[n - 1] += CONTENT_W - widths.reduce((a, b) => a + b, 0);
  const border = { style: BorderStyle.SINGLE, size: 4, color: 'C9D3CE' };
  const borders = { top: border, bottom: border, left: border, right: border };
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: widths,
    layout: TableLayoutType.FIXED,
    rows: rows.map((r, i) => new TableRow({
      tableHeader: i === 0,
      cantSplit: true,
      children: widths.map((w, c) => new TableCell({
        width: { size: w, type: WidthType.DXA },
        borders,
        shading: i === 0 ? { type: ShadingType.CLEAR, color: 'auto', fill: LIGHT } : undefined,
        margins: { top: 60, bottom: 60, left: 90, right: 90 },
        children: [new Paragraph({
          spacing: { before: 0, after: 0, line: 260 },
          children: runs(r[c] || '', { size: 17, bold: i === 0 ? true : undefined, color: INK }),
        })],
      })),
    })),
  });
}

function convert(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  const body = [];
  let listInstance = 0, inNumbered = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('```')) {
      const code = [];
      while (++i < lines.length && !lines[i].startsWith('```')) code.push(lines[i]);
      code.forEach((c, k) => body.push(new Paragraph({
        shading: { type: ShadingType.CLEAR, color: 'auto', fill: CODEBG },
        spacing: { before: k === 0 ? 120 : 0, after: k === code.length - 1 ? 160 : 0, line: 240 },
        indent: { left: 120, right: 120 },
        children: [new TextRun({ text: c || ' ', font: MONO, size: 16, color: INK })],
      })));
      continue;
    }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        if (!/^\|[\s:|-]+\|?\s*$/.test(lines[i])) rows.push(cells(lines[i]));
        i++;
      }
      i--;
      body.push(table(rows));
      body.push(new Paragraph({ spacing: { before: 0, after: 120 }, children: [] }));
      continue;
    }
    if (/^---+\s*$/.test(line)) {
      body.push(new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: 'C9D3CE', space: 1 } }, spacing: { before: 120, after: 120 }, children: [] }));
      continue;
    }
    let m;
    if ((m = line.match(/^(#{1,3}) (.*)/))) {
      const lvl = m[1].length;
      body.push(new Paragraph({
        heading: lvl === 1 ? HeadingLevel.TITLE : lvl === 2 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
        children: runs(m[2]),
      }));
      inNumbered = false;
      continue;
    }
    if ((m = line.match(/^- \[ \] (.*)/))) {
      body.push(new Paragraph({ numbering: { reference: 'box', level: 0 }, children: runs(m[1]) }));
      continue;
    }
    if ((m = line.match(/^[-*] (.*)/))) {
      body.push(new Paragraph({ numbering: { reference: 'bul', level: 0 }, children: runs(m[1]) }));
      continue;
    }
    if ((m = line.match(/^\d+\. (.*)/))) {
      if (!inNumbered) { listInstance++; inNumbered = true; }
      body.push(new Paragraph({ numbering: { reference: 'num', level: 0, instance: listInstance }, children: runs(m[1]) }));
      continue;
    }
    if (line.trim() === '') { inNumbered = false; continue; }
    body.push(new Paragraph({ children: runs(line) }));
  }
  return body;
}

const heading = (size, before, after, color) => ({
  run: { font: FONT, size, bold: true, color },
  paragraph: { spacing: { before, after }, keepNext: true, keepLines: true },
});

fs.mkdirSync(OUT, { recursive: true });
(async () => {
  for (const [src, out, short] of JOBS.filter(j => !process.argv[2] || j[1].startsWith(process.argv[2]))) {
    const md = fs.readFileSync(path.join(ROOT, src), 'utf8');
    const doc = new Document({
      creator: 'Proiect cabinet kinetoterapie',
      title: short,
      styles: {
        default: { document: { run: { font: FONT, size: 21, color: INK }, paragraph: { spacing: { after: 100, line: 288 } } } },
        paragraphStyles: [
          { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal', ...heading(36, 0, 200, INK) },
          { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, ...heading(28, 320, 120, GREEN), outlineLevel: 0 },
          { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, ...heading(23, 220, 80, INK), outlineLevel: 1 },
        ],
      },
      numbering: {
        config: [
          { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 260 } } } }] },
          { reference: 'box', levels: [{ level: 0, format: LevelFormat.BULLET, text: '☐', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 300 } } } }] },
          { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 440, hanging: 320 } } } }] },
        ],
      },
      sections: [{
        properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
        headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: `Cabinet kinetoterapie A (PFA) + B (PFI) + SRL comun · ${short}`, size: 16, color: '6B7570' })] })] }) },
        footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
          new TextRun({ children: ['Pagina ', PageNumber.CURRENT, ' din ', PageNumber.TOTAL_PAGES], size: 16, color: '6B7570' }),
        ] })] }) },
        children: convert(md),
      }],
    });
    fs.writeFileSync(path.join(OUT, out), await Packer.toBuffer(doc));
    console.log('scris', out);
  }
})();
