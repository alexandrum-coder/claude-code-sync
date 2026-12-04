// Generează trecere-pfa-srl.md și datele paginii #trecere din mockup, din trecere-data.js.
// Rulare: node surse-md/build-trecere.js  (din folderul proiectului)
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const D = require('./trecere-data.js');

// Același calcul rulează și în pagină (se injectează ca text).
function trCalc(V, C, K, S, SM) {
  const net = Math.max(0, V - C);
  const casBase = net >= 24 * SM ? 24 * SM : net >= 12 * SM ? 12 * SM : 0;
  const pCAS = 0.25 * casBase, pCASS = 0.10 * Math.min(Math.max(net, 6 * SM), 72 * SM);
  const pTax = 0.10 * Math.max(0, net - pCAS - pCASS);
  const pfa = { keep: net - pCAS - pCASS - pTax, tax: pCAS + pCASS + pTax, cas: pCAS };
  // s > 0: A salariată, SRL micro (1% din venituri); s = 0: fără salariat, impozit 16% pe profit.
  const srl = s => {
    const emp = s * 12 * 1.0225, micro = s > 0 ? 0.01 * V : 0;
    const sCAS = s * 12 * 0.25, salNet = s * 12 * 0.65 * 0.9;
    const pre = Math.max(0, V - C - K - emp - micro);
    const profit = s > 0 ? pre : pre * 0.84;
    const divNet = profit * 0.84;
    const b = divNet < 6 * SM ? 0 : divNet < 12 * SM ? 6 * SM : divNet < 24 * SM ? 12 * SM : 24 * SM;
    const keep = salNet + divNet - 0.10 * b;
    return { keep, tax: V - C - K - keep, cas: sCAS };
  };
  return { pfa, sal: srl(S), div: srl(0) };
}

const f = n => Math.round(n).toLocaleString('ro-RO').replace(/ /g, '.');
const { V, C, K, S, SM } = D.calc;
const r = trCalc(V, C, K, S, SM);
const sgn = n => (n >= 0 ? '+' : '−') + f(Math.abs(n));
const out = [];
out.push(`# Trecerea lui A de la PFA la SRL în 2027`, '',
  `Situația legală la ${D.date}. A lucrează în recuperarea planșeului pelvin, numai cu femei, fără aparate: o cameră închisă și o masă de tratament. B rămâne PFI. Ce poartă eticheta [de confirmat] se întreabă la instituția indicată înainte de pasul respectiv.`, '',
  `Dacă Colegiul a refuzat PFA-ul și A lucrează acum ca cabinet individual, pașii sunt aceiași. La pasul de radiere se închide cabinetul individual, nu PFA-ul.`, '',
  `## Pe scurt`, '',
  `Trecerea la SRL nu aduce taxe mai mici. Cu A salariată la minimul pe economie plus dividende, rămân cam aceiași bani ca la PFA, iar contribuția la pensie scade la jumătate. Fără niciun salariat, SRL-ul pierde regimul micro și iese clar mai scump. Merită pentru răspunderea limitată, pentru angajări și pentru o firmă care poate primi asociați. Pentru economie la taxe, nu merită.`, '',
  `## Cât rămâne la A pe an, exemplu`, '',
  `Venit ${f(V)} lei, cheltuieli ${f(C)} lei (partea lui A din costurile comune și costurile proprii), contabil în plus la SRL ${f(K)} lei, fără recepție, salariul minim presupus ${f(SM)} lei. Reguli din 2026 aplicate pe 2027. **[de confirmat: contabil, cotele din 2027]**`, '',
  `| | PFA | SRL micro, A salariată + dividende | SRL fără salariat, numai dividende |`, `|---|---|---|---|`,
  `| Rămân la A | ${f(r.pfa.keep)} lei | ${f(r.sal.keep)} lei | ${f(r.div.keep)} lei |`,
  `| Față de PFA | – | ${sgn(r.sal.keep - r.pfa.keep)} lei | ${sgn(r.div.keep - r.pfa.keep)} lei |`,
  `| Contribuție la pensie (CAS) | ${f(r.pfa.cas)} lei | ${f(r.sal.cas)} lei | 0 lei |`, '',
  `Ipoteze: PFA în sistem real, CAS pe 24 de salarii minime, CASS 10% din venitul net, impozit 10%. SRL micro cu 1% din venituri, contribuțiile angajatorului de 2,25%, salariul fără deducerea personală. SRL-ul fără salariat plătește impozit pe profit de 16%. Impozit pe dividende 16%, CASS pe dividende pe plafoane de 6, 12 și 24 de salarii minime. Recepția nu e inclusă; cu o recepționeră angajată de SRL, regimul micro se păstrează și fără salariul lui A.`, '');
out.push(`## Plusuri (+)`, '');
D.pros.forEach(([t, d]) => out.push(`- **${t}.** ${d}`));
out.push('', `## Minusuri (−)`, '');
D.cons.forEach(([t, d]) => out.push(`- **${t}.** ${d}`));
out.push('', `## Ce schimbă specializarea pe planșeul pelvin`, '');
D.pelvic.forEach(([t, d]) => out.push(`- **${t}.** ${d}`));
out.push('', `## Checklistul, în ordine`, '');
let n = 0;
D.stages.forEach((s, i) => {
  out.push(`### Etapa ${i + 1}. ${s.t} (${s.when})`, '');
  if (s.n) out.push(s.n, '');
  s.items.forEach(it => {
    n++;
    const tags = [it.j ? 'împreună cu B' : '', it.dec ? 'decizie' : ''].filter(Boolean);
    out.push(`- [ ] ${n}. ${it.t}. Unde: ${it.at}.${tags.length ? ' (' + tags.join(', ') + ')' : ''}${it.c ? ` **[de confirmat: ${it.c}]**` : ''}`);
  });
  out.push('');
});
out.push('Checklist de lucru, nu opinie juridică sau fiscală. Cifrele sunt ilustrative.', '');
fs.writeFileSync(path.join(__dirname, 'trecere-pfa-srl.md'), out.join('\n'));

const html = path.join(ROOT, 'mockup', 'index.html');
let h = fs.readFileSync(html, 'utf8');
const re = /\/\*TR-START\*\/[\s\S]*?\/\*TR-END\*\//;
if (!re.test(h)) throw new Error('lipsesc markerii TR în index.html');
h = h.replace(re, () => `/*TR-START*/const TR=${JSON.stringify(D)};${trCalc.toString()}/*TR-END*/`);
fs.writeFileSync(html, h);
console.log('scris trecere-pfa-srl.md și datele din mockup:', n, 'pași;', f(r.pfa.keep), f(r.sal.keep), f(r.div.keep));
