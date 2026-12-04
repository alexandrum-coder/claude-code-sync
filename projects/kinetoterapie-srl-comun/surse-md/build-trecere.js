// Generează trecere-pfa-srl.md și datele din mockup-a/index.html (artifactul lui A), din trecere-data.js.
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
  `La ${f((V - C) / 12)} lei pe lună după cheltuieli, SRL-ul cu A salariată pe salariul minim îi lasă cu ${f((r.sal.keep - r.pfa.keep) / 12)} lei pe lună mai mult decât PFA-ul, dar contribuția la pensie scade la jumătate. Fără niciun salariat, SRL-ul plătește 16% pe profit și A nu mai contribuie deloc la pensie. Diferența se pierde ușor în costurile primului an și în pensia mai mică. SRL-ul se justifică prin răspunderea limitată, prin angajări și prin posibilitatea unui asociat, nu prin taxe.`, '',
  `## Cât rămâne la A pe an, exemplu`, '',
  `Venit net înainte de taxe ${f(V - C)} lei pe an (${f((V - C) / 12)} lei pe lună, după cheltuieli), contabil și bancă în plus la SRL ${f(K)} lei, fără recepție, salariul minim presupus ${f(SM)} lei. Reguli din 2026 aplicate pe 2027. **[de confirmat: contabil, cotele din 2027]**`, '',
  `| | PFA | SRL micro, A salariată + dividende | SRL fără salariat, numai dividende |`, `|---|---|---|---|`,
  `| Rămân la A | ${f(r.pfa.keep)} lei | ${f(r.sal.keep)} lei | ${f(r.div.keep)} lei |`,
  `| Față de PFA | – | ${sgn(r.sal.keep - r.pfa.keep)} lei | ${sgn(r.div.keep - r.pfa.keep)} lei |`,
  `| Contribuție la pensie (CAS) | ${f(r.pfa.cas)} lei | ${f(r.sal.cas)} lei | 0 lei |`, '',
  `Ipoteze: PFA în sistem real, CAS pe 24 de salarii minime, CASS 10% din venitul net, impozit 10%. SRL micro cu 1% din venituri, contribuțiile angajatorului de 2,25%, salariul fără deducerea personală. SRL-ul fără salariat plătește impozit pe profit de 16%. Impozit pe dividende 16%, CASS pe dividende pe plafoane de 6, 12 și 24 de salarii minime. Recepția nu e inclusă; cu o recepționeră angajată de SRL, regimul micro se păstrează și fără salariul lui A.`, '');
const pf = trCalc(72000, 0, 0, 0, SM).pfa;
out.push(`## Taxele la PFA, pe înțeles`, '',
  `Cota nu e 45%. Cifra vine din adunarea 25% + 10% + 10%, dar CAS-ul se plătește pe un plafon (12 sau 24 de salarii minime), iar impozitul de 10% se calculează după ce scazi CAS și CASS.`, '',
  `| Taxa, la ${f(V - C)} lei net pe an | Cum se calculează | Pe an | Pe lună |`, `|---|---|---|---|`,
  `| CAS 25% | pe 24 de salarii minime (${f(24 * SM)} lei) | ${f(r.pfa.cas)} | ${f(r.pfa.cas / 12)} |`,
  `| CASS 10% | din tot venitul net | ${f((V - C) * 0.1)} | ${f((V - C) * 0.1 / 12)} |`,
  `| Impozit 10% | din venit minus CAS și CASS | ${f(r.pfa.tax - r.pfa.cas - (V - C) * 0.1)} | ${f((r.pfa.tax - r.pfa.cas - (V - C) * 0.1) / 12)} |`,
  `| **Total** | **${(r.pfa.tax / (V - C) * 100).toFixed(1).replace('.', ',')}%** | **${f(r.pfa.tax)}** | **${f(r.pfa.tax / 12)}** |`, '',
  `Taxele se plătesc o dată pe an, prin Declarația unică, până pe 25 mai anul următor. Lunar se pun deoparte într-un cont separat.`, '',
  `### Treptele CAS`, '',
  `CAS-ul nu crește lin cu venitul, ci în trepte: nimic sub ${f(12 * SM)} lei, 12 salarii minime până la ${f(24 * SM - 1)} lei, 24 de salarii minime de la ${f(24 * SM)} lei. Cu 100 lei peste prag rămâi cu circa 11.600 lei mai puțin. Câștigul se recuperează abia pe la 118.100 lei net pe an.`, '',
  `| Venit net pe an | Total taxe | Rămâne |`, `|---|---|---|`);
[60000, 103700, 103800, 120000, 200000].forEach(x => { const q = trCalc(x, 0, 0, 0, SM).pfa; out.push(`| ${f(x)} | ${f(q.tax)} (${(q.tax / x * 100).toFixed(1).replace('.', ',')}%) | ${f(q.keep)} |`); });
out.push('', `### Ce soluții există`, '');
D.solutii.forEach(([t, d]) => out.push(`- **${t}.** ${d}`));
out.push('', `### Dacă A lucrează la un cabinet care nu e al ei`, '',
  `Exemplu: încasează 10.000 lei pe lună și dă cabinetului 40%. Cu factură pentru acești 40%, venitul net e 72.000 lei pe an: CAS pe 12 salarii minime ${f(pf.cas)} lei, CASS 7.200 lei, impozit ${f(pf.tax - pf.cas - 7200)} lei. Total ${f(pf.tax)} lei, adică ${(pf.tax / 72000 * 100).toFixed(1).replace('.', ',')}% din cei 6.000 lei pe lună. Rămân circa ${f(pf.keep / 12)} lei pe lună.`, '',
  `Regulă de pus deoparte pentru un venit net între ${f(12 * SM)} și ${f(24 * SM)} lei pe an: 19% din venitul net lunar plus circa 975 lei.`, '',
  `Fără factură, partea cabinetului nu se scade: taxele se calculează pe toți cei 120.000 lei, iar din cei 72.000 rămași efectiv mai rămân circa 25.800 lei pe an. E nevoie de contract scris și de facturi. Dacă A lucrează doar acolo, cu spațiul, programul și pacientele cabinetului, există riscul ca ANAF să reîncadreze colaborarea drept salariu. **[de confirmat: contabil]**`, '');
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

const html = path.join(ROOT, 'mockup-a', 'index.html');
let h = fs.readFileSync(html, 'utf8');
const re = /\/\*TR-START\*\/[\s\S]*?\/\*TR-END\*\//;
if (!re.test(h)) throw new Error('lipsesc markerii TR în index.html');
h = h.replace(re, () => `/*TR-START*/const TR=${JSON.stringify(D)};${trCalc.toString()}/*TR-END*/`);
fs.writeFileSync(html, h);
console.log('scris trecere-pfa-srl.md și datele din mockup:', n, 'pași;', f(r.pfa.keep), f(r.sal.keep), f(r.div.keep));
