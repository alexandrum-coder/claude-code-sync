// Generează checklist-pfa-pfi.md și datele checklistului din mockup, din checklist-data.js.
// Rulare: node surse-md/build-checklist.js  (din folderul proiectului)
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const D = require('./checklist-data.js');
const BR = { neg: 'Dacă Colegiul refuză PFA-ul', pos: 'Dacă Colegiul acceptă PFA-ul' };
const other = { A: 'B', B: 'A' };

const lane = L => {
  const out = [];
  let n = 0;
  D.stages.forEach((s, si) => {
    const items = s.items.filter(it => it.w.includes(L));
    if (!items.length) return;
    out.push(`### Etapa ${si + 1}. ${s.t}`, '');
    if (s.n) out.push(s.n, '');
    for (const it of items) {
      n++;
      const pre = it.br ? `**${BR[it.br]}:** ` : '';
      const tags = [it.j ? `împreună cu ${other[L]}` : '', it.dec ? 'decizie' : ''].filter(Boolean);
      out.push(`- [ ] ${n}. ${pre}${it.t}. Unde: ${it.at}.${tags.length ? ' (' + tags.join(', ') + ')' : ''}${it.c ? ` **[de confirmat: ${it.c}]**` : ''}`);
    }
    out.push('');
  });
  return { md: out.join('\n'), n };
};
const A = lane('A'), B = lane('B');
const md = `# Checklist cronologic: A (PFA) și B (PFI)

Situația legală la ${D.date}. Pașii sunt în ordinea în care se rezolvă: fiecare etapă are nevoie de actele din etapele de dinainte. Pașii marcați „împreună” îi faceți amândoi o singură dată. Ce poartă eticheta [de confirmat] se întreabă la instituția indicată înainte de depunere.

| Marcaj | Înseamnă |
|---|---|
| împreună cu A / B | pas comun, făcut o singură dată pentru amândoi |
| decizie | răspunsul schimbă pașii următori |
| Dacă Colegiul refuză / acceptă PFA-ul | pas valabil doar pe una dintre cele două ramuri ale lui A |

Cel mai probabil, Colegiul nu acceptă PFA-ul: OUG 83/2000 nu îl are printre formele de exercitare. Planificați după ramura „refuză” până la răspunsul scris.

## A · PFA (${A.n} pași, cu ambele ramuri)

${A.md}
## B · PFI (${B.n} pași)

${B.md}
Checklist de lucru, nu opinie juridică. Sursele oficiale au fost consultate prin extrase.
`;
fs.writeFileSync(path.join(__dirname, 'checklist-pfa-pfi.md'), md);
const html = path.join(ROOT, 'mockup', 'index.html');
let h = fs.readFileSync(html, 'utf8');
const re = /\/\*CL-START\*\/[\s\S]*?\/\*CL-END\*\//;
if (!re.test(h)) throw new Error('lipsesc markerii CL în index.html');
h = h.replace(re, () => `/*CL-START*/const CL=${JSON.stringify(D)};/*CL-END*/`);
fs.writeFileSync(html, h);
console.log('scris checklist-pfa-pfi.md și datele din mockup:', A.n, 'pași A,', B.n, 'pași B');
