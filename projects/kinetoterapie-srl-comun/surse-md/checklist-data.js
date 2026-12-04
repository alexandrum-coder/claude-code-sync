// Sursa unică a checklistului cronologic. build-checklist.js generează din ea
// checklist-pfa-pfi.md (pentru .docx/.pdf) și datele din mockup/index.html.
// w: A | B | AB · j: pas făcut împreună · br: neg (Colegiul refuză PFA-ul) | pos (îl acceptă) · c: de confirmat
module.exports = {
  date: '4 decembrie 2026',
  stages: [
    { t: 'Verificări înainte de orice cheltuială', n: 'Nimic nu se semnează și nu se plătește până nu sunt bifate toate punctele din această etapă.', items: [
      { w: 'AB', t: 'Verifică viza autorizației de liberă practică pe anul în curs și creditele EMC', at: 'CFZRO, colegiul teritorial' },
      { w: 'AB', t: 'Verifică vechimea de minimum 3 ani ca kinetoterapeut, cerută titularului de cabinet', at: 'contracte, adeverințe de vechime' },
      { w: 'AB', t: 'Verifică polița de malpraxis: pe numele tău, de minimum echivalentul a 20.000 euro, valabilă din prima zi de lucru', at: 'asigurător' },
      { w: 'A', t: 'Cere Colegiului un răspuns scris: e PFA-ul acceptat ca formă de exercitare a kinetoterapiei?', at: 'CFZRO', dec: true },
      { w: 'B', t: 'Verifică ce e „PFI”-ul tău: cabinet individual cu certificat DSP sau doar înregistrare fiscală la ANAF', at: 'DSP Ilfov, ANAF' },
      { w: 'AB', j: true, t: 'Stabiliți cu contabilul structura: SRL comun sau două cabinete grupate fără SRL. Calculul include plafonul micro cumulat cu veniturile cabinetelor și TVA-ul pe care SRL-ul nu îl recuperează', at: 'contabil' },
    ] },
    { t: 'Spațiul, înainte de semnătură', items: [
      { w: 'AB', j: true, t: 'Alegeți spațiul după cerințele minime: acces pentru scaun cu rotile, 4,5–5 mp pe pacient în sala de lucru, vestiar și duș cu apă caldă, ventilație naturală', at: 'schița spațiului (OMS 1992/2023)' },
      { w: 'AB', j: true, t: 'Pre-verificare cu schița: procedura de autorizare, cine e titularul, ce lipsește din spațiu', at: 'DSP Ilfov' },
      { w: 'AB', j: true, t: 'Cereți adresa de neîncadrare la avizul de securitate la incendiu (HG 571/2016)', at: 'ISU Ilfov' },
      { w: 'AB', j: true, t: 'În bloc: avizul comitetului executiv al asociației și acordul vecinilor direct afectați, scris pentru „cabinet de kinetoterapie”', at: 'asociația de proprietari, vecinii', c: 'Primăria Voluntari, pentru schimbarea destinației' },
      { w: 'AB', j: true, t: 'Negociați contractul cu proprietarul: subînchiriere expresă către cabinete, destinația „cabinet de kinetoterapie”, ieșire fără penalități dacă autorizarea eșuează, durata cel puțin cât avizele. Până la SRL se semnează doar o promisiune', at: 'avocat, proprietar' },
    ] },
    { t: 'Forma de exercitare a lui A', n: 'Depinde de răspunsul scris al Colegiului din prima etapă.', items: [
      { w: 'A', br: 'neg', t: 'Pregătești cabinetul individual: urmezi pașii de aviz, DSP și ANAF ca un cabinet nou', at: 'CFZRO, DSP Ilfov, ANAF' },
      { w: 'A', br: 'neg', t: 'Păstrezi PFA-ul activ până ai certificatul DSP și codul fiscal de cabinet individual. Nu există nicio zi în care facturează ambele forme', at: 'contabil' },
      { w: 'A', br: 'pos', t: 'Mențiune pentru noul sediu sau punct de lucru', at: 'ONRC' },
      { w: 'A', br: 'pos', t: 'Actualizezi codul CAEN Rev. 3 până la 25.03.2027', at: 'ONRC' },
    ] },
    { t: 'SRL-ul comun', n: 'Dacă renunțați la SRL, contractul de închiriere îl semnați amândoi, ca coloctari, iar pașii din această etapă dispar.', items: [
      { w: 'AB', j: true, t: 'Rezervarea denumirii și actul constitutiv cu clauzele pentru 50/50: blocaj, retragere, deces, preempțiune', at: 'avocat, ONRC' },
      { w: 'AB', j: true, t: 'Declarațiile de asociat, administrator și beneficiar real', at: 'avocat sau contabil, ONRC' },
      { w: 'AB', j: true, t: 'Capitalul social (minimum 500 lei) și înmatricularea, cu sediul în spațiul ales', at: 'bancă, ONRC' },
      { w: 'AB', j: true, t: 'Contractul de închiriere dintre SRL și proprietar, semnat după înmatriculare', at: 'SRL, proprietar' },
      { w: 'AB', j: true, t: 'Contul bancar al SRL-ului, SPV, e-Factura și regimul fiscal stabilit cu contabilul', at: 'bancă, ANAF, contabil' },
    ] },
    { t: 'Contractele dintre voi', items: [
      { w: 'AB', j: true, t: 'Convenția de grupare a cabinetelor (OUG 83/2000): obiect, spațiu, personal, chei de împărțire, fără patrimoniu comun, încetare, roluri GDPR', at: 'avocat' },
      { w: 'A', t: 'Contractul de subînchiriere și servicii dintre SRL și cabinetul tău. Pentru SRL semnează B, cu aprobarea adunării asociaților', at: 'avocat' },
      { w: 'B', t: 'Contractul de subînchiriere și servicii dintre SRL și cabinetul tău. Pentru SRL semnează A, cu aprobarea adunării asociaților', at: 'avocat' },
      { w: 'AB', t: 'Contractul de împuternicire GDPR cu SRL-ul (art. 28) și, pentru agenda comună, acordul de operatori asociați (art. 26)', at: 'avocat' },
    ] },
    { t: 'Amenajarea și dotarea', items: [
      { w: 'AB', j: true, t: 'Amenajarea, pe SRL, după schița verificată la DSP', at: 'SRL' },
      { w: 'AB', j: true, t: 'Dotarea minimă: spalier, saltea, oglindă, cel puțin 3 aparate, goniometru, tensiometru', at: 'SRL', c: 'CFZRO, lista din procedură' },
      { w: 'AB', j: true, t: 'Buletinele de verificare ANMDMR și contractul de service pentru aparatele electromedicale', at: 'SRL, service avizat' },
      { w: 'AB', t: 'Contractul de colectare a deșeurilor medicale, pe cabinetul tău sau prin mandat dat SRL-ului', at: 'firmă autorizată', c: 'DSP Ilfov' },
    ] },
    { t: 'Avizul Colegiului', items: [
      { w: 'AB', t: 'Regulamentul de funcționare și programul cabinetului', at: 'titularul' },
      { w: 'AB', t: 'Dosarul de avizare: cerere, act de identitate, autorizația vizată, dovada spațiului cu schiță, declarația de dotare, dovada vechimii, convenția de grupare, dovada taxei', at: 'CFZRO' },
      { w: 'A', br: 'pos', t: 'Adaugi la dosar certificatul ONRC al PFA-ului', at: 'ONRC', c: 'CFZRO' },
      { w: 'AB', t: 'Vizita reprezentantului teritorial și referatul de dotare', at: 'CFZRO' },
      { w: 'AB', t: 'Primești avizul cabinetului', at: 'CFZRO' },
    ] },
    { t: 'Înregistrarea la DSP', items: [
      { w: 'AB', t: 'Cererea de înregistrare în Registrul unic al cabinetelor, cu avizul Colegiului', at: 'DSP Ilfov', c: 'DSP Ilfov, lista exactă' },
      { w: 'A', br: 'pos', t: 'Întrebi dacă PFA-ul se înregistrează și aici', at: 'DSP Ilfov', c: 'CFZRO și DSP Ilfov' },
      { w: 'AB', t: 'Primești certificatul de înregistrare, cu adresa din Voluntari', at: 'DSP Ilfov' },
    ] },
    { t: 'Înregistrarea fiscală și banca', items: [
      { w: 'A', br: 'neg', t: 'Formularul 070 de înregistrare fiscală a cabinetului individual, cu certificatul DSP', at: 'ANAF', c: 'contabil, formular și termen' },
      { w: 'B', t: 'Formularul 070: înregistrare, dacă cabinetul e nou, sau mențiuni pentru noul sediu, dacă există deja', at: 'ANAF', c: 'contabil' },
      { w: 'A', br: 'pos', t: 'Declararea punctului de lucru din Voluntari', at: 'ONRC, ANAF', c: 'contabil' },
      { w: 'AB', t: 'Cont bancar profesional, separat de cel personal, și POS propriu', at: 'bancă' },
      { w: 'AB', t: 'Acces în Spațiul Privat Virtual (SPV), unde vin facturile de la SRL', at: 'ANAF' },
      { w: 'A', br: 'neg', t: 'Ultima factură pe PFA, apoi radierea PFA-ului', at: 'ONRC, contabil' },
    ] },
    { t: 'Autorizația sanitară', items: [
      { w: 'AB', j: true, t: 'Programul de curățenie și dezinfecție, cu produse avizate', at: 'SRL, firma de curățenie' },
      { w: 'AB', t: 'Cererea de autorizare, cu certificatul DSP și dovada spațiului', at: 'DSP Ilfov', c: 'DSP Ilfov, procedura și titularul' },
      { w: 'AB', t: 'Vizita de evaluare și autorizația sanitară de funcționare', at: 'DSP Ilfov' },
    ] },
    { t: 'Înainte de primul pacient', items: [
      { w: 'AB', t: 'Facturier sau chitanțier pe numele cabinetului, registrul de încasări și plăți, registrul-inventar', at: 'contabil' },
      { w: 'A', br: 'pos', t: 'Casă de marcat, dacă PFA-ul nu intră în excepția pentru profesii libere', at: 'distribuitor autorizat', c: 'contabil' },
      { w: 'AB', t: 'Consimțământul informat pentru adulți și pentru minori, fișa pacientului, nota de informare GDPR', at: 'avocat', c: 'avocat, pentru minori' },
      { w: 'AB', t: 'Registrul activităților de prelucrare a datelor (art. 30 GDPR)', at: 'titularul' },
      { w: 'AB', t: 'Lista ta de tarife, stabilită de tine, și programul, afișate la vedere (OG 21/1992)', at: 'titularul' },
      { w: 'AB', t: 'Mandat scris pentru recepție, dacă încasează numerar în numele tău, și borderoul zilnic de predare', at: 'titularul, SRL' },
      { w: 'AB', t: 'Pe ușă, pe site și pe formulare apare mențiunea „servicii prestate de cabinetul individual…”', at: 'titularul' },
    ] },
    { t: 'Prima lună', items: [
      { w: 'AB', t: 'Declarația unică cu venitul estimat, în 30 de zile de la începerea activității', at: 'ANAF', c: 'contabil' },
      { w: 'AB', t: 'Fiecare încasare trecută zilnic în registru', at: 'titularul' },
      { w: 'AB', t: 'Prima factură de la SRL: verifici anexa de alocare și plătești din contul profesional', at: 'SRL, contabil' },
      { w: 'AB', t: 'Treci în calendar viza anuală, expirarea poliței de malpraxis, 25 mai și revizuirea cheilor la 6 luni', at: 'titularul' },
    ] },
  ],
};
