// Sursa unică pentru trecerea lui A de la PFA la SRL în 2027.
// Din ea se generează trecere-pfa-srl.md (apoi documentul 05) și pagina #trecere din mockup.
// Rulare: node surse-md/build-trecere.js
module.exports = {
  date: '4 decembrie 2026',
  stages: [
    {
      t: 'Decizia, cu cifre și răspunsuri scrise',
      when: 'cu 6 luni înainte de ziua T',
      n: 'Ziua T este prima zi în care SRL-ul încasează de la paciente. Până la ea, PFA-ul lucrează normal. Nimic nu se înființează până nu sunt bifate punctele de aici.',
      items: [
        { t: 'Faci cu contabilul calculul pe cifrele reale din 2026: PFA, SRL cu tine salariată, SRL fără salariat. Cere-i și cotele confirmate pentru 2027', at: 'contabilul', dec: 1, c: 'contabil: cota dividendelor și salariul minim în 2027' },
        { t: 'Verifici dacă SRL-ul tău poate fi microîntreprindere. Dacă ai peste 25% într-un SRL comun care e deja micro, SRL-ul tău nu mai poate fi. În varianta fără SRL comun, problema nu apare', at: 'contabilul', dec: 1, c: 'contabil' },
        { t: 'Întrebi Colegiul în scris dacă un SRL cu asociat unic kinetoterapeut poate funcționa ca cabinet de practică independentă, ce acte cere și ce dotare minimă acceptă pentru un cabinet fără aparate, doar cu masă de tratament', at: 'Colegiul Fizioterapeuților (CFZRO)', dec: 1, c: 'CFZRO: dotarea minimă fără aparate' },
        { t: 'Întrebi DSP dacă la schimbarea titularului din PFA în SRL e nevoie de autorizație sanitară nouă sau ajunge declarația pe propria răspundere', at: 'DSP Ilfov', c: 'DSP Ilfov' },
        { t: 'Discuți cu B schimbarea: convenția de grupare se reface pe numele SRL-ului, iar costurile comune se împart la fel', at: 'întâlnire cu B', j: 1 },
        { t: 'Întrebi asigurătorul dacă polița de malpraxis acoperă munca prin SRL și tehnicile intracavitare (evaluarea și tratamentul intravaginal sau intrarectal)', at: 'asigurătorul de malpraxis' },
        { t: 'Alegi ziua T: începutul unei luni, cel mai bine al unui trimestru. Cu cât e mai târziu în an, cu atât PFA-ul a strâns mai mult venit pe anul acela', at: 'tu, cu contabilul', dec: 1 },
      ],
    },
    {
      t: 'Firma pe hârtie',
      when: 'cu 5 luni înainte',
      items: [
        { t: 'Verifici și rezervi denumirea. Nu folosi cuvinte ca „clinică” sau „centru medical” dacă cabinetul nu are acest statut', at: 'ONRC, online' },
        { t: 'Act constitutiv: asociat unic și administrator A, activitate principală CAEN 8695 (activități de fizioterapie, CAEN Rev. 3), capital social 500 lei', at: 'ONRC, model standard sau avocat', c: 'contabil: codul CAEN exact' },
        { t: 'Sediul: contract de subînchiriere sau comodat pentru același spațiu, cu acordul proprietarului. În apartament de bloc, și acordul asociației și al vecinilor', at: 'proprietarul spațiului' },
        { t: 'Depui capitalul social și semnezi declarația pe propria răspundere a asociatului', at: 'banca, ONRC' },
      ],
    },
    {
      t: 'Înmatricularea',
      when: 'cu 4 luni înainte',
      n: 'Din ziua înmatriculării curg 90 de zile în care firma trebuie să aibă un salariat ca să rămână microîntreprindere.',
      items: [
        { t: 'Depui dosarul și primești certificatul de înregistrare cu CUI', at: 'ONRC, online' },
        { t: 'Alegi impozitul pe veniturile microîntreprinderii (1% din venituri). Nu te înregistrezi în scopuri de TVA: serviciile de kinetoterapie sunt scutite', at: 'ANAF, prin contabil', c: 'contabil: plafonul TVA de 395.000 lei' },
        { t: 'Deschizi contul de firmă și ceri un terminal POS pentru plata cu cardul', at: 'banca' },
        { t: 'Semnezi contractul cu contabilul. SRL-ul ține contabilitate în partidă dublă și depune bilanț anual', at: 'contabilul' },
      ],
    },
    {
      t: 'Avizele pe numele SRL-ului',
      when: 'cu 3 luni până la o lună înainte',
      n: 'Aici se pot pierde săptămâni. PFA-ul continuă să lucreze până la ultimul act primit.',
      items: [
        { t: 'Ceri avizul Colegiului pentru cabinetul SRL-ului: act constitutiv, certificat ONRC, dovada spațiului, autorizația ta de liberă practică, polița de malpraxis, lista dotării', at: 'CFZRO', c: 'CFZRO: lista actelor' },
        { t: 'Înregistrezi cabinetul SRL-ului în Registrul unic al cabinetelor', at: 'DSP Ilfov' },
        { t: 'Obții autorizarea sanitară sau depui declarația pe propria răspundere, după cum ți-a răspuns DSP', at: 'DSP Ilfov', c: 'DSP Ilfov' },
        { t: 'Ceri pe numele SRL-ului adresa de la ISU că spațiul nu are nevoie de aviz de incendiu, dacă DSP o cere', at: 'ISU Ilfov' },
        { t: 'Actualizezi polița de malpraxis: menționează SRL-ul și tehnicile intracavitare', at: 'asigurătorul' },
      ],
    },
    {
      t: 'Salariatul, casa de marcat, datele',
      when: 'în luna dinainte',
      items: [
        { t: 'Angajezi salariatul pentru regimul micro: o normă întreagă sau mai multe contracte part-time care însumează o normă. Fără recepție, salariatul ești chiar tu, cu normă întreagă. Dacă angajați recepție, o recepționeră angajată de SRL-ul tău cu normă întreagă îndeplinește și ea condiția', at: 'contabilul, REVISAL', dec: 1, c: 'contabil: dacă asociatul unic angajat contează' },
        { t: 'Pentru salariat: medicina muncii, instruirea de protecție a muncii și contractul înregistrat în REVISAL înainte de prima zi', at: 'medicina muncii, firma de protecția muncii' },
        { t: 'Cumperi și fiscalizezi casa de marcat. Un SRL care încasează direct de la paciente dă bon fiscal', at: 'distribuitorul, ANAF', c: 'contabil' },
        { t: 'GDPR pe SRL: nota de informare nouă, registrul prelucrărilor, contracte noi cu programarea online și cu contabilul. Datele despre sănătatea intimă au acces restrâns', at: 'consultant GDPR sau avocat' },
        { t: 'Muți pe SRL chiria, utilitățile, furnizorii de consumabile și contractul de deșeuri medicale', at: 'fiecare furnizor' },
        { t: 'Refaci convenția de grupare cu B pe numele SRL-ului', at: 'cu B, avocat', j: 1 },
        { t: 'Pregătești schimbarea pe site, pe profilul Google, pe programare și pe formulare: alt nume, alt CUI, aceeași adresă', at: 'tu' },
      ],
    },
    {
      t: 'Ziua T',
      when: 'ziua schimbării',
      n: 'Să nu existe nicio zi în care nu poți încasa și nicio zi în care încasează și PFA-ul, și SRL-ul.',
      items: [
        { t: 'PFA-ul emite ultima chitanță în ziua dinainte. SRL-ul dă primul bon în ziua T', at: 'cabinetul' },
        { t: 'Anunți pacientele: cabinetul și programările rămân aceleași, se schimbă doar firma de pe bon. Le dai nota de informare nouă', at: 'mesaj și la prima ședință' },
        { t: 'Fișele pacientelor trec la SRL doar cu acordul scris al fiecăreia sau pe un temei legal confirmat. Arhiva PFA-ului se păstrează cât cere legea', at: 'avocat GDPR', c: 'avocat: temeiul pentru transferul fișelor' },
        { t: 'Masa de tratament și celelalte bunuri ale PFA-ului trec la SRL prin vânzare la valoarea rămasă sau prin aport în natură la capital', at: 'contabilul', c: 'contabil' },
      ],
    },
    {
      t: 'Închiderea PFA-ului',
      when: 'în prima lună după',
      items: [
        { t: 'Ceri radierea PFA-ului din Registrul comerțului', at: 'ONRC', c: 'ONRC: termenul de radiere după încetare' },
        { t: 'Anunți Colegiul și DSP că vechiul cabinet nu mai funcționează, ca să fie scos din registre', at: 'CFZRO, DSP Ilfov' },
        { t: 'Închizi contul bancar al PFA-ului după ultimele plăți și păstrezi actele contabile 10 ani', at: 'banca' },
        { t: 'Depui Declarația unică pentru veniturile PFA-ului din anul schimbării, până pe 25 mai anul următor', at: 'ANAF, SPV', c: 'contabil' },
      ],
    },
    {
      t: 'Primul an cu SRL-ul',
      when: 'lunar, trimestrial, anual',
      items: [
        { t: 'Îți plătești salariul lunar, dacă ai contract de muncă în SRL, și dividendele o dată pe an, după bilanț. Dividende mai dese se dau numai pe situații interimare', at: 'contabilul' },
        { t: 'Depui declarația de impozit micro în fiecare trimestru și bilanțul anual', at: 'contabilul' },
        { t: 'Declari CASS pe dividende în Declarația unică', at: 'ANAF, SPV' },
        { t: 'Urmărești plafoanele: 100.000 euro pentru micro (adunat cu firmele legate), 395.000 lei pentru TVA, 400.000 lei cifră de afaceri, peste care capitalul urcă la 5.000 lei', at: 'contabilul, la fiecare trimestru' },
        { t: 'Nu lași activul net să scadă sub jumătate din capitalul social. Altfel nu poți primi înapoi banii împrumutați firmei', at: 'contabilul' },
        { t: 'Viza anuală a autorizației de liberă practică rămâne pe numele tău, ca înainte', at: 'CFZRO' },
      ],
    },
  ],
  pros: [
    ['Răspunderea e limitată', 'Pentru chirie, furnizori sau credite răspunde firma, nu casa ta. Malpraxisul rămâne personal, deci polița nu se schimbă.'],
    ['Poți angaja alți kinetoterapeuți', 'Cabinetul poate crește cu încă o sală și cu un coleg angajat. Un PFA poate avea cel mult trei angajați.'],
    ['Banii lăsați în firmă se pot reinvesti', 'Ce nu scoți ca dividend rămâne în firmă pentru o sală nouă, cursuri sau o rezervă.'],
    ['Firma poate fi vândută sau poate primi un asociat', 'B ar putea intra mai târziu ca asociat. Un PFA nu se vinde și nu are asociați.'],
    ['Contracte cu firme și clinici', 'Abonamentele pentru angajatele unei companii sau colaborările cu o clinică se semnează mai ușor cu un SRL.'],
  ],
  cons: [
    ['Fără salariat, firma iese mai scumpă', 'Fără niciun angajat, SRL-ul pierde regimul micro și plătește 16% pe profit, apoi încă 16% pe dividende. La cifrele din exemplu, rămân circa 24.000 lei pe an mai puțin decât la PFA.'],
    ['Câștigul e mic dacă îți iei salariu', 'Cu salariul minim plus dividende, rămâi cam cu aceiași bani ca la PFA.'],
    ['Pensie mai mică', 'Pe dividende nu se plătește contribuția la pensie. Pe salariul minim plătești cam jumătate din cât plătește acum PFA-ul.'],
    ['Banii nu mai sunt ai tăi direct', 'Se scot doar ca salariu sau dividend, cu acte și cu taxe. Retragerea liberă din cont, ca la PFA, nu mai există.'],
    ['Costuri fixe mai mari', 'Contabil pentru partidă dublă și bilanț, salariat obligatoriu pentru micro, casă de marcat, bancă.'],
    ['Avizele se iau din nou', 'Colegiul și DSP trebuie să aprobe din nou cabinetul, de data asta pe SRL. Dacă un act întârzie, întârzie și ziua T.'],
    ['Plafoane și reguli care se schimbă', 'Plafonul micro a scăzut de la 500.000 la 100.000 euro în trei ani și se adună cu firmele legate. Nimic nu garantează regulile din 2027.'],
    ['Fișele pacientelor trec la altă entitate', 'Pentru GDPR, SRL-ul e alt operator decât PFA-ul. Transferul cere acord sau temei legal.'],
    ['Se închide mai greu', 'Un SRL se dizolvă și se lichidează, cu bilanț de lichidare. Un PFA se radiază cu o cerere.'],
  ],
  pelvic: [
    ['Fără aparate, trecerea e simplă', 'Nu ai aparate de declarat la ANMDMR, iar la SRL trec doar masa de tratament și consumabilele.'],
    ['Dotarea minimă e riscul principal', 'O sursă de presă vorbește de cel puțin trei aparate pentru un cabinet de fizioterapie. Dacă Colegiul cere asta, avizul se blochează și la PFA, și la SRL.'],
    ['Consimțământ scris pentru evaluarea intimă', 'Pentru evaluarea și tratamentul intracavitar: acord scris separat și dreptul pacientei de a avea un însoțitor.'],
    ['Camera și masa', 'Cameră închisă, fără să se vadă din afară, loc de schimbat și masă de tratament reglabilă. Asta e toată dotarea de acum.'],
    ['Consumabile de unică folosință', 'Mănușile, lubrifiantul și husele se aruncă după fiecare pacientă, deci ai nevoie de contract pentru deșeuri medicale, pe PFA și apoi pe SRL.'],
    ['Cabinet doar pentru femei', 'Formularea din reclame și din regulament trebuie să explice motivul medical (sănătatea pelvină a femeii), ca să nu fie citită drept refuz discriminatoriu.'],
  ],
  calc: { V: 384000, C: 63300, K: 3600, S: 4325, SM: 4325 },
};
