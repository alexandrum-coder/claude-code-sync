# Plan de înființare și funcționare: cabinet privat de kinetoterapie A (PFA) + B (PFI) + SRL comun 50/50

Data verificării: 04.12.2026. Sursele oficiale (legislatie.just.ro, anaf.ro, onrc.ro, colegiulfizioterapeutilor.ro) nu au putut fi deschise direct din sesiune. Verificarea s-a făcut pe extrase din documente oficiale și pe surse de specialitate. Tot ce poartă eticheta **[de confirmat: X]** se verifică la instituția X înainte de semnare. Documentul este un plan de lucru, nu consultanță juridică.

---

## 0. Premisele care schimbă structura (citește înainte de restul)

| # | Premisă | Ce am găsit | Efect asupra planului |
|---|---|---|---|
| P1 | A lucrează ca PFA | OUG 44/2008, art. 2, exclude profesiile liberale reglementate prin lege specială. Kinetoterapia este reglementată ca fizioterapie: diploma de kinetoterapie e titlu oficial de calificare în fizioterapie (Legea 229/2016, art. 11). Specializarea lui A, recuperarea planșeului pelvin, nu schimbă încadrarea. În practică, CFZRO menționează fizioterapeuți „PFA sau PFI”. | **[de confirmat: CFZRO]** dacă PFA-ul lui A e acceptat sau trebuie transformat în cabinet individual. Până la răspuns, nu semnați contracte pe PFA. |
| P2 | Modelul „costuri comune, facturare separată” | OUG 83/2000 prevede **cabinetele grupate**: o convenție scrisă între titularii a două sau mai multe cabinete individuale, care folosesc în comun spațiul, personalul și dotările, fiecare păstrându-și individualitatea față de terți. | Varianta recomandată: **două cabinete individuale grupate + SRL-ul ca proprietar sau locatar al spațiului și al dotărilor comune**. SRL-ul nu prestează fizioterapie și nu are nevoie de obiect medical. |
| P3 | SRL „la cost” | A și B dețin fiecare 50%, deci sunt persoane afiliate cu SRL-ul (Cod fiscal, art. 7 pct. 26: prag de 25%). Tranzacțiile dintre afiliați se fac la valoare de piață (art. 11). | „Strict la cost” nu lasă SRL-ul pe zero: la micro, impozitul de 1% se aplică la venituri, deci refacturarea fără adaos produce o pierdere lunară mică (impozitul, comisioanele bancare, costurile nerefacturabile). Se stabilește un adaos minim, documentat, care le acoperă. Costurile pur trecătoare (chirie, utilități) au cheie scrisă; serviciile proprii ale SRL-ului au adaos justificat ca preț de piață. Contabilul compară micro cu impozitul pe profit. **[de confirmat: contabil]** |
| P4 | TVA | Kinetoterapia e scutită de TVA **fără drept de deducere** (art. 292 alin. (1) lit. a) sau c)). | Dacă SRL-ul devine plătitor de TVA, TVA-ul de pe facturile către A și B devine cost pentru ei. Țineți SRL-ul sub plafonul de scutire de 395.000 lei (art. 310) cât se poate. **[de confirmat: contabil]** |

---

## 1. Modelul economic și juridic

- **Pacientul** primește factura sau chitanța de la PFA A sau de la PFI B și plătește direct în contul sau casa celui care l-a tratat. SRL-ul nu apare în tranzacție.
- **SRL-ul** facturează lunar lui A și lui B: subînchirierea spațiului, folosirea echipamentelor comune și serviciile administrative (curățenie, utilități, soft, contabilitatea comună), fiecare cu anexa de alocare.
- **Costurile comune:** ce folosesc amândoi. Se alocă după cheia din contract: 50/50, după ședințe, după ore de sală sau după suprafață.
- **Costurile individuale:** consumabile proprii, cursuri, asigurarea de malpraxis, reclama proprie, echipamente folosite de unul singur. Le plătește direct PFA-ul sau PFI-ul, pe factura lui.
- **Cum nu devine SRL-ul beneficiarul veniturilor medicale:** nu are POS, cont sau chitanțier pentru pacienți, nu semnează contracte cu pacienții și nu emite documente pentru ședințe. Prețurile lui se calculează din costuri, nu ca procent din încasările medicale.
- **Separarea banilor:** trei conturi profesionale (SRL, PFA A, PFI B), plus conturile personale. Fiecare plată pleacă din contul titularului facturii.

```
Pacient A ──bani──► PFA A (cont/POS A) ◄──factură/chitanță── PFA A
Pacient B ──bani──► PFI B (cont/POS B) ◄──factură/chitanță── PFI B

Furnizori comuni ──facturi pe CUI SRL──► SRL
SRL ──factură lunară + anexă alocare──► PFA A   |   SRL ──factură lunară + anexă──► PFI B
PFA A ──plată din contul PFA──► SRL   |   PFI B ──plată din contul PFI──► SRL
SRL ──plată──► furnizori comuni

Furnizori individuali ──factură pe A sau B──► PFA A / PFI B (plată directă, fără SRL)
```
Mockup-ul interactiv arată același flux, pas cu pas: `mockup/index.html`.

---

## 2. Structura SRL-ului

| Element | Propunere | De ce |
|---|---|---|
| Denumire | 3 variante, verificate și rezervate la ONRC | Dacă brandul e comun, denumirea SRL-ului nu trebuie să sugereze că SRL-ul prestează kinetoterapie (P2). |
| Sediu social | La adresa cabinetului, cu acordul proprietarului | Simplifică dosarul. Sediul la domiciliul unui asociat amestecă patrimoniile. |
| CAEN principal | **6820**: închirierea și subînchirierea bunurilor imobiliare proprii sau închiriate | Activitatea dominantă e punerea spațiului la dispoziție. |
| CAEN secundare | **7739** (închirierea altor echipamente, inclusiv medicale) | Acoperă folosirea echipamentelor. Codul **8210** (secretariat și suport) se adaugă doar dacă angajați recepție. |
| CAEN 8695 (fizioterapie, inclusiv kinetoterapie) | **Nu**, în varianta recomandată | Ar transforma SRL-ul în cabinet cu personalitate juridică, cu aviz CFZRO și obligații medicale. |
| CAEN Rev. 3 | Înregistrare direct pe Rev. 3 (termenul pentru firmele existente: 25.03.2027, prin HG 788/2026) | **[de confirmat: ONRC]** |
| Capital | Minimum 500 lei. Minimum 5.000 lei dacă cifra de afaceri netă trece de 400.000 lei (Legea 239/2025, art. VI) | Recomandat: 5.000 lei de la început (2.500 lei fiecare), ca să nu fie nevoie de majorare. |
| Cote și aporturi | 50/50, aport în numerar | Aportul în natură cere evaluare și creează dispute la ieșire. Mai curat: SRL-ul cumpără aparatura de la asociat, cu factură, la valoare de piață. |
| Regim fiscal | Micro 1% dacă cifra de afaceri e sub 100.000 euro **și** SRL-ul are cel puțin un salariat. Modelul de bază nu are recepție, deci SRL-ul nu are salariat și plătește impozit pe profit de 16%, dintr-un profit aproape de zero. | Niciun asociat nu poate deține peste 25% într-un alt SRL care aplică regimul micro. Termenul de angajare pentru un SRL nou: **[de confirmat: contabil]**. |

**Administrare**

| Variantă | Avantaje | Riscuri |
|---|---|---|
| Ambii administratori, semnătură conjunctă pentru tot | Control egal | Blocaj operativ dacă unul lipsește |
| Ambii administratori, fiecare singur sub prag, conjunct peste prag | **Recomandată**: rapid în operațiuni, protejat la sume mari | Pragul trebuie scris clar |
| Un singur asociat administrator | Simplu | Dezechilibru de putere la 50/50, răspundere concentrată |
| Administrator extern | Neutralitate | Cost lunar, rar justificat la această dimensiune |

**Reguli de decizie**
- **Curent:** sub un prag de X lei pe operațiune (propunere: 3.000 lei), decide orice administrator.
- **Unanimitate:** achiziții sau contracte peste prag, împrumuturi, angajări și concedieri, închirieri, conturi bancare și drepturi de semnătură, dividende, modificarea actului constitutiv, vânzarea echipamentelor peste prag, schimbarea cheii de alocare, intrarea unui terț, dizolvarea.
- **Blocaj 50/50:** (1) negociere scrisă, 15 zile; (2) mediere, cu mediator numit în actul constitutiv; (3) arbitraj sau instanță; (4) clauză de ieșire: fiecare poate oferi să cumpere sau să vândă la prețul stabilit de un evaluator independent. **[de confirmat: avocat]**
- **Împrumuturi de la asociați:** numai cu contract scris, dobândă și scadență, prin virament. Se rambursează înaintea dividendelor.
- **Dividende:** numai din profit aprobat prin situațiile financiare, proporțional cu cotele.
- **Ieșirea unui asociat:** preempțiune pentru celălalt; evaluator ANEVAR; plată în 6–12 luni; cel care iese nu votează pe tema propriei ieșiri; echipamentele rămân la SRL; contractul SRL–PFA/PFI încetează cu preaviz.
- **Deces, incapacitate, faliment:** moștenitorii primesc contravaloarea părților sociale și nu intră automat în SRL. Incapacitatea de peste N luni declanșează mecanismul de ieșire.
- **Neconcurență:** cel mult 12 luni după ieșire, rază limitată, cu compensație. Pacientul își alege liber terapeutul. **[de confirmat: avocat]**
- **Brand, site, rețele, recenzii:** marca și domeniul aparțin SRL-ului. Paginile individuale sunt ale fiecărui terapeut. Recenziile de pe pagina comună rămân acolo. La ieșire, nimeni nu preia brandul comun fără acord scris.

---

## 3. Actul constitutiv: lista clauzelor

1. Identificarea asociaților și a administratorilor.
2. Denumirea, sediul, durata nelimitată.
3. Obiectul de activitate: principal 6820; secundare 7739 și 8210.
4. Capitalul, aporturile în numerar, cotele 50/50.
5. Aporturile în natură: preferabil niciunul; dacă există, cu evaluare.
6. Administrarea: puteri, praguri, semnătura electronică, semnătura bancară conjunctă peste prag.
7. Adunarea asociaților: convocare, cvorum de 100% pentru deciziile importante, vot electronic.
8. Deciziile cu unanimitate (lista din secțiunea 2).
9. Drepturile și obligațiile asociaților, inclusiv interdicția de a folosi bunurile SRL-ului în interes personal.
10. Profit, pierdere, rezerve, dividende.
11. Cesiunea părților sociale: preempțiune, evaluare, termene.
12. Ieșire, excludere, deces, incapacitate.
13. Mecanismul de deblocare.
14. Dizolvare și lichidare, inclusiv împărțirea echipamentelor și a obligațiilor.
15. Soluționarea neînțelegerilor.
16. Mențiune: textul final se verifică de avocat înainte de depunerea la ONRC.

---

## 4. Checklist înființare SRL

| Document / pas | Pregătește | Semnează | Unde | Observații |
|---|---|---|---|---|
| Rezervare denumire | A sau B | n/a | ONRC | 3 variante |
| Acte de identitate | A, B | n/a | ONRC | |
| Contract pentru sediu (închiriere sau comodat cu proprietarul) | Avocat | Proprietar, SRL | ONRC | Cu destinația de cabinet |
| Acordul proprietarului pentru destinația de cabinet | Proprietar | Proprietar | ONRC, DSP, CFZRO | **[de confirmat: DSP Ilfov]** |
| Acordul asociației de proprietari sau al vecinilor | A, B | Asociația | DSP / primărie | Doar în bloc **[de confirmat: DSP Ilfov, Primăria Voluntari]** |
| Act constitutiv | Avocat | A, B | ONRC | |
| Declarații (asociați, administratori, beneficiar real) | Avocat sau contabil | A, B | ONRC | |
| Dovada capitalului | A, B | n/a | Bancă, ONRC | **[de confirmat: banca]** dacă deschide contul înainte de CUI |
| Cerere de înregistrare | Avocat sau A | Administrator | ONRC | Online, semnătură electronică |
| CUI și înregistrare fiscală | n/a | n/a | ONRC / ANAF | Odată cu înmatricularea |
| Regimul fiscal (micro / profit), TVA | Contabil | Administrator | ANAF | Sub 395.000 lei, TVA-ul nu e obligatoriu |
| Cont bancar | Administrator | Ambii | Bancă | Semnătură conjunctă peste prag |
| SPV și e-Factura | Contabil | Administrator | ANAF | Facturile SRL către PFA/PFI se transmit în e-Factura |
| Contract de muncă, REVISAL | Contabil | Administrator | ITM | Condiție pentru micro |
| Calendarul declarațiilor | Contabil | n/a | n/a | Depinde de regim |
| Confirmarea că SRL-ul poate presta infrastructură fără aviz medical | Avocat | n/a | CFZRO | **[de confirmat: CFZRO]** |

---

## 5. Dosarul de avizare și autorizare a cabinetului

**Titularii:** fiecare terapeut are autorizația lui de liberă practică. Fiecare cabinet individual are aviz CFZRO și certificat de înregistrare la DSP Ilfov. Convenția de grupare intră în ambele dosare. Pentru autorizația sanitară, titularul (spațiul sau fiecare cabinet) e **[de confirmat: DSP Ilfov]**.

| Document | Titular | Emitent / unde | Observații |
|---|---|---|---|
| Autorizație de liberă practică, cu aviz anual | A, B | CFZRO (colegiul teritorial) | Depinde de creditele EMC |
| Malpraxis | A, B | Asigurător | Pentru avizare și avizul anual |
| Cerere de avizare a cabinetului | A, B | CFZRO | Procedura CFZRO (HCN 63/2023, modificată în 2024) |
| Dovada spațiului, cu schiță | SRL către A și B | CFZRO, DSP | Contractul de subînchiriere e piesă de dosar |
| Referat de dotare | Reprezentant CFZRO | CFZRO | Vizită în spațiu |
| Declarația de dotare minimă | A, B | CFZRO | |
| Experiența titularului | A, B | CFZRO | Minimum 3 ani, conform procedurii **[de confirmat: CFZRO]** |
| ROF și program | A, B | CFZRO, DSP | ROF comun, cu anexe individuale |
| Convenția de grupare | A, B | Ambele dosare | OUG 83/2000 |
| Certificat de înregistrare în Registrul unic | A, B | DSP Ilfov, cu aviz CFZRO | OMS 1992/2023 |
| Autorizația sanitară de funcționare | **[de confirmat: DSP]** | DSP Ilfov (OMS 1030/2009) | Pe declarație sau pe referat de evaluare **[de confirmat: DSP Ilfov]** |
| Fișe de post, doar dacă SRL-ul angajează personal | SRL | Intern | |
| Igienă, deșeuri, contract de colectare | SRL | DSP | |
| SSM, PSI, plan de evacuare | SRL | ITM, ISU | Serviciu extern |
| Consimțământ, notă GDPR, fișe de evaluare și tratament, registru, arhivare | A, B (operatori) | Intern | Secțiunea 8 |

---

## 6. Contractele SRL–PFA A și SRL–PFI B

Câte un set pentru fiecare, cu clauze identice în afară de cote și sloturi.

**A. Subînchiriere sau închiriere a spațiului și a echipamentelor** (în locul comodatului)
- Obiectul: sălile de tratament (exclusiv sau în sloturi); folosirea în comun a sălii de așteptare, a grupului sanitar și a depozitului.
- Programul, sloturile și regula de schimb.
- Durată 3–5 ani, prelungire automată, reziliere cu preaviz de 60–90 de zile, penalități de întârziere.
- Prețul: cota din costurile spațiului, după cheia din anexă.
- **Comodatul gratuit:** între afiliați, folosința gratuită poate fi tratată ca avantaj impozabil și lasă SRL-ul fără venituri pentru costurile pe care le plătește. Evitați-l. **[de confirmat: contabil]**
- Reparațiile curente le face SRL-ul și le refacturează. Daunele cauzate de un terapeut le plătește el. Reparațiile majore se decid cu unanimitate.
- Asigurare: SRL-ul asigură spațiul și echipamentele comune; fiecare terapeut, echipamentele proprii.
- Inventarul și procesul-verbal de predare, ca anexe.
- Lista separată a echipamentelor proprii ale terapeutului.
- Accesul pacienților, intimitatea, dezinfecția între ședințe.

**B. Prestări servicii administrative și de infrastructură**
- Softul de programări (fiecare terapeut doar pe agenda lui), telefon, email, soft, curățenie, utilități, internet, contabilitatea comună, arhivare.
- Prețul: costul real alocat plus adaosul documentat pentru serviciile proprii ale SRL-ului (P3). Fiecare serviciu are o bază de calcul: buget, consum, timp de personal, ședințe sau suprafață.
- Factură lunară până pe 5, plată în 10 zile, penalități, raport lunar cu anexa.
- Dovada prestării: anexa, facturile furnizorilor, agenda.
- Acord de împuternicire GDPR (art. 28): SRL-ul prelucrează date pentru programări și arhivă.

**C. Regulament intern comun**
Program, săli și echipamente, programări, comportamentul față de pacienți, confidențialitate, igienă și consumabile, chei și alarmă, reclamații, personal comun și individual, concedii, înlocuiri, urgențe.

---

## 7. Anexa lunară de alocare (model)

**Coloane:** Luna | Furnizor și nr. factură | Descriere | Valoare fără TVA | TVA | Total | TVA deductibilă la SRL | Beneficiar real (SRL / A / B / ambii) | Cheie | Cota A | Cota B | Factura SRL către A | Factura SRL către B | Document justificativ | Observații și aprobare

Exemplu (lei fără TVA; cifre ilustrative; A: 160 de ședințe și 120 de ore, B: 120 de ședințe și 100 de ore)

| Cost | Valoare | Beneficiar | Cheie | A | B | Justificativ |
|---|---:|---|---|---:|---:|---|
| Chirie | 6.000 | ambii | 50/50 (săli egale) | 3.000 | 3.000 | Contract proprietar |
| Utilități | 900 | ambii | ore de sală | 491 | 409 | Facturi furnizori |
| Internet și telefonie | 250 | ambii | 50/50 | 125 | 125 | Factură |
| Curățenie | 1.500 | ambii | ore de sală | 818 | 682 | Contract firmă |
| Soft de programări | 300 | ambii | 50/50 | 150 | 150 | Factură |
| Contabilitate SRL | 700 | ambii | 50/50 | 350 | 350 | Contract |
| Amortizare echipament comun | 400 | ambii | ore de sală | 218 | 182 | Fișa mijlocului fix |
| Reparație echipament comun | 350 | ambii | 50/50 | 175 | 175 | Deviz + factură |
| Reparație cauzată de B | 280 | B | integral | 0 | 280 | Proces-verbal |
| Consumabile comune | 400 | ambii | ședințe | 229 | 171 | Bon de consum |
| Consumabile individuale A | n/a | A | n/a | n/a | n/a | Cumpărate direct de A |
| Publicitate comună | 500 | ambii | 50/50 | 250 | 250 | Factură |
| Publicitate individuală B | n/a | B | n/a | n/a | n/a | Plătită direct de B |
| Asigurare spațiu și echipamente | 120 | ambii | 50/50 | 60 | 60 | Poliță |
| Aparat de 24.000 lei, pe 36 de luni | 667 | ambii | ore de sală | 364 | 303 | Plan de amortizare **[de confirmat: contabil]** |
| Adaos pentru serviciile proprii ale SRL-ului | x% | ambii | proporțional | ... | ... | Dacă se aplică (P3) |

Anexa se semnează lunar de ambii asociați. O cheie se schimbă numai cu unanimitate, de la luna următoare.

---

## 8. Încasările de la pacienți

- **Emitentul:** PFA A sau PFI B emite factura sau chitanța, ca furnizor. SRL-ul nu emite documente pentru ședințe.
- **Numerar:** chitanțierul și registrul de casă ale fiecărui terapeut. Profesiile liberale exercitate fără societate comercială sunt exceptate de la casa de marcat (OUG 28/1999). Pentru PFA, excepția e neclară. **[de confirmat: contabil]**
- **Card:** câte un POS pe contul fiecărui terapeut, sau profiluri separate pe același aparat, dacă banca le oferă **[de confirmat: banca]**. POS-ul SRL-ului nu se folosește pentru ședințe.
- **Transfer:** IBAN-ul terapeutului apare pe factură și în confirmarea programării.
- **Un singur POS sau un singur cont:** banii unui terapeut ar intra la celălalt sau la SRL, adică venit nedeclarat la unul și venit fără temei la altul. Nu se acceptă nici temporar.
- **Programările:** fiecare terapeut își ține agenda în softul comun, pe contul lui. Modelul nu include recepție. Dacă o angajați, regulile ei sunt în anexa de la final.
- **Avansuri, abonamente, anulări, rambursări:** politica fiecărui terapeut, afișată. Avansul îl încasează terapeutul. Rambursarea o face cel care a încasat, pe același canal.
- **Conținutul facturii:** datele lui A sau B, CIF sau CNP, serviciul și numărul de ședințe, prețul, mențiunea de scutire de TVA (art. 292). Mențiunea autorizației de liberă practică: **[de confirmat: CFZRO]**. Arhivare: conform termenelor legale pentru documentele financiar-contabile.
- **e-Factura B2C:** Legea 88/2026 a scos din obligație prestatorii identificați prin CNP și, în general, facturile către persoane fizice fără cod fiscal. Data de aplicare și situația PFA-ului: **[de confirmat: contabil]**.
- **GDPR:** fiecare terapeut e operator pentru pacienții lui. SRL-ul e persoană împuternicită (art. 28). Datele de sănătate (art. 9) cer acces pe roluri, parole pe dispozitive și dulap încuiat pentru fișele pe hârtie.

---

## 9. Procedura de achiziții comune

1. Sub 3.000 lei: orice administrator, cu informarea celuilalt. Peste 3.000 lei: acordul scris al ambilor. Peste 10.000 lei: minimum 2 oferte comparative.
2. Plata se face din contul SRL-ului, pe factură emisă pe SRL. Bunul aparține SRL-ului.
3. Utilizarea se dovedește prin agenda pe sală sau pe aparat.
4. Alocarea se face după orele de folosire. Peste 80% folosire de către unul: îl cumpără el sau i se alocă integral.
5. Amortizarea urmează regulile contabile, iar cota lunară intră în anexă.
6. Vânzarea, donarea sau casarea: decizie unanimă, proces-verbal, ieșire din inventar. Vânzarea către un asociat se face la valoare de piață.
7. Facturile, garanțiile, fișele tehnice și inventarul se păstrează la SRL. Inventarul se face anual.

---

## 10. Separarea financiară strictă

- Trei conturi profesionale distincte: SRL, PFA A, PFI B.
- Nicio încasare medicală în contul SRL-ului.
- Nicio plată personală sau individuală din contul SRL-ului, nici cu cardul lui.
- Niciun împrumut informal: numai contract scris și virament.
- Nicio încasare „în numele altcuiva” fără mandat scris și fără documentele titularului.
- Nicio factură fără prestare reală și fără anexă.
- Nicio împărțire automată 50/50 a costurilor individuale.
- Niciun preț SRL–PFA/PFI fără bază de calcul.
- Banii personali nu plătesc facturi profesionale, iar banii profesionali nu plătesc cheltuieli personale.

---

## 11. Riscuri și măsuri

| Risc | Consecință | Măsură |
|---|---|---|
| SRL-ul încasează ședințele și redistribuie banii | Reîncadrarea veniturilor, impozitare dublă, SRL care acționează ca un cabinet neavizat, casă de marcat | POS și cont pe fiecare terapeut; SRL fără CAEN medical |
| Costuri individuale trecute la comune | Cheltuieli nedeductibile, conflict | Anexă semnată de ambii; lista costurilor individuale în contract |
| Lipsa documentelor de consum | Facturile SRL-ului greu de apărat | Pontaj, agendă, bonuri de consum |
| Prețuri nerealiste SRL–PFA/PFI sau „strict la cost” | Ajustare ANAF (art. 11); pierdere la SRL din impozitul micro pe venituri | Adaos minim documentat, recalculat anual cu contabilul |
| Comodat gratuit între afiliați | Avantaj impozabil | Închiriere cu preț |
| PFA neacceptat de CFZRO | Cabinetul nu poate fi avizat | Confirmare scrisă înainte de contracte |
| SRL plătitor de TVA | +21% cost nedeductibil pentru A și B | Monitorizarea plafonului de 395.000 lei |
| Micro fără salariat | Fără recepție, SRL-ul nu are salariat și plătește impozit pe profit | Calcul comparativ cu contabilul. Dacă angajați recepție, contractul se semnează în termen |
| Colaboratori fără contract | Muncă nedeclarată, amenzi | Contracte de muncă prin SRL sau contracte civile corect încadrate |
| Breșă de date medicale | Amendă GDPR, pierderea încrederii | Roluri operator și împuternicit, acces pe roluri, registru de prelucrări |
| Răspundere profesională | Despăgubiri | Malpraxis individual valabil; asigurarea spațiului la SRL |
| Blocaj între asociați | Paralizarea SRL-ului | Mediere și clauză de ieșire în actul constitutiv |

---

## 12. Planul de implementare

| # | Etapă | Act | Pregătește | Semnează | Unde | Risc dacă lipsește |
|---|---|---|---|---|---|---|
| 1 | Confirmarea formei de exercitare (P1) și a grupării (P2) | Întrebare scrisă | A, B | n/a | CFZRO | Tot restul se poate reface |
| 2 | Verificarea autorizațiilor și a malpraxisului | Autorizații, polițe | A, B | n/a | CFZRO | Fără ele, cabinetul nu primește aviz |
| 3 | Spațiul și destinația | Extras CF, acordul proprietarului | A, B | Proprietar | n/a | Spațiu neautorizabil |
| 4 | Pre-verificarea cerințelor DSP | Schița spațiului | A, B | n/a | DSP Ilfov | Investiții refăcute |
| 5 | Rezervarea denumirii | Cerere | A | n/a | ONRC | |
| 6 | Actul constitutiv | Act constitutiv | Avocat | A, B | ONRC | Blocaj 50/50 fără soluție |
| 7 | Înregistrarea SRL-ului | Dosar ONRC | Avocat sau A | Administrator | ONRC | Termen **[de confirmat: ONRC]** |
| 8 | Cont, capital, SPV, regim fiscal | Opțiuni ANAF | Contabil | Administrator | Bancă, ANAF | Regim fiscal greșit |
| 9 | Contractul SRL–proprietar | Contract | Avocat | SRL, proprietar | n/a | |
| 10 | Contractele SRL–A și SRL–B, convenția de grupare A–B | Contracte | Avocat | SRL, A, B | n/a | Lipsește dovada spațiului |
| 11 | Autorizația sanitară | Cerere sau declarație | A, B sau SRL | **[de confirmat: DSP]** | DSP Ilfov | Funcționare neautorizată |
| 12 | Avizele CFZRO | Dosarele de avizare | A, B | A, B | CFZRO | |
| 13 | Înregistrarea cabinetelor | Certificat | A, B | n/a | DSP Ilfov | |
| 14 | Opțional: angajarea recepției, SSM, PSI | Contract de muncă | Contabil, SSM | SRL | ITM | Fără salariat, SRL-ul plătește impozit pe profit |
| 15 | Tarife, chei, proceduri | Anexă, proceduri | A, B | A, B | n/a | Conflicte în luna 1 |
| 16 | Contabilitate, facturare, POS-uri | Contracte bancare | Contabil | A, B, SRL | Bancă | Încasări amestecate |
| 17 | GDPR și formularele pentru pacienți | Formulare | Avocat | A, B | n/a | Amenzi |
| 18 | Deschiderea | Lista de verificări finale | A, B | n/a | n/a | n/a |

---

## 13. Documente de redactat, în ordinea priorității

1. Întrebarea către CFZRO (formă de exercitare, grupare, titularul avizului)
2. Actul constitutiv
3. Cererea de înregistrare la ONRC
4. Convenția de grupare A–B
5. Subînchiriere SRL–PFA A
6. Subînchiriere SRL–PFI B
7. Prestări servicii SRL–PFA A
8. Prestări servicii SRL–PFI B
9. Regulamentul de organizare și funcționare
10. Anexa lunară de alocare (Excel cu formule)
11. Procedura de achiziții comune
12. Procedura de încasări și facturare a pacienților
13. Procedura de facturare SRL–PFA/PFI
14. Evidența consumabilelor
15. Inventarul echipamentelor și al spațiului
16. Regulile de folosire a echipamentelor
17. Procedura GDPR, registrul de prelucrări, acordul operator–împuternicit
18. Consimțământul informat
19. Fișa de evaluare și fișa de tratament
20. Contractul cu pacientul (opțional)
21. Procedura de ieșire a unui asociat
22. Procedura de soluționare a neînțelegerilor

---

## 14. Întrebări esențiale, înainte de actele finale

1. Adresa exactă din Voluntari: spațiu comercial sau apartament în bloc?
2. Spațiul e închiriat de la un terț, deținut de unul dintre voi sau cumpărat de SRL?
3. A are un PFA înregistrat la ONRC sau un cabinet individual la DSP/CFZRO? Ce formă apare pe autorizația fiecăruia?
4. Cine deține azi echipamentele și care rămân proprietate individuală?
5. Modelul nu include recepție. Plănuiți să angajați una mai târziu?
6. Câte ședințe pe lună estimați pentru fiecare și la ce tarif?
7. Care e bugetul lunar estimat al costurilor comune?
8. SRL-ul lucrează strict la cost sau acceptați un adaos mic pentru serviciile proprii?
9. Abonament fix lunar cu regularizare, sau costuri reale alocate lunar?
10. Există datorii fiscale, credite sau alte firme în care vreunul dintre voi are peste 25%?
11. Brand comun sau identitate profesională separată?
12. Ce bancă folosiți? Oferă POS cu profiluri separate?

---

## 15. Încheiere

**Rezumat executiv**
Fiecare kinetoterapeut își păstrează cabinetul (PFA sau PFI), își facturează și își încasează singur pacienții. Cele două cabinete se grupează printr-o convenție (OUG 83/2000). SRL-ul 50/50 ține spațiul și aparatura comună și le refacturează lunar, cu anexa de alocare semnată de amândoi. SRL-ul nu are activitate medicală, POS sau cont pentru pacienți. Înainte de orice cheltuială trebuie lămurite trei puncte: dacă CFZRO acceptă PFA-ul lui A, cum se justifică prețul dintre SRL și asociații afiliați, și cine e titularul autorizației sanitare. Regimul probabil al SRL-ului este micro 1% pe venituri, cu recepționerul ca salariat, deci SRL-ul are nevoie de un adaos minim ca să nu lucreze în pierdere. Cât timp rămâne sub 395.000 lei, SRL-ul nu are de ce să intre în TVA, pentru că A și B nu pot deduce TVA-ul.

**Verificări finale înainte de deschidere**
- [ ] Autorizațiile de liberă practică valabile, cu avizul anual
- [ ] Malpraxis valabil pentru A și B
- [ ] Avizele CFZRO și convenția de grupare
- [ ] Certificatele DSP și autorizația sanitară
- [ ] Contractele SRL–proprietar, SRL–A, SRL–B semnate, cu inventar
- [ ] POS-uri și conturi separate, testate cu o tranzacție
- [ ] Facturiere și chitanțiere pe A și pe B
- [ ] Opțional, doar dacă angajați recepție: contract, REVISAL, SSM, PSI
- [ ] Formularele GDPR, consimțământul, fișele
- [ ] Anexa de alocare simulată pentru luna 1
- [ ] Contractul de deșeuri, planul de curățenie, afișajele obligatorii

**De confirmat**
- **CFZRO:** PFA ca formă de exercitare; actele pentru cabinetele grupate; dacă SRL-ul fără CAEN medical are nevoie de aviz; mențiunile obligatorii pe factură.
- **DSP Ilfov:** autorizația sanitară (declarație sau referat; un titular sau câte unul pe cabinet); certificatele de înregistrare; cerințele pentru spațiu.
- **Contabil:** micro sau profit; termenul de angajare; TVA; prețurile de transfer și adaosul; casa de marcat pentru PFA; e-Factura după Legea 88/2026; amortizarea; deductibilitatea la A și B.
- **Avocat:** actul constitutiv, deblocarea 50/50, neconcurența, contractele, acordul GDPR.
- **Banca:** POS-uri separate; deschiderea contului SRL înainte sau după CUI.

## Anexă: dacă angajați recepție (opțional)

Modelul de bază nu are recepție. Dacă o angajați mai târziu, costul de exemplu este de 4.800 lei pe lună (cost total angajator), împărțit după ședințe.

- **Cu SRL comun:** SRL-ul angajează recepționerul și pune costul în anexa lunară, ca orice cheltuială comună. SRL-ul capătă astfel un salariat, deci poate aplica regimul micro. Codul CAEN 8210 se adaugă în actul constitutiv.
- **Fără SRL, cabinete grupate:** recepționerul are două contracte cu jumătate de normă, câte unul cu fiecare cabinet. Nu se face cu un singur angajator care îi refacturează celuilalt jumătate: cabinetul care refacturează se apropie de plafonul de TVA de 395.000 lei. **[de confirmat: contabil]**
- **Încasări:** recepția nu încasează pentru SRL. Primește numerar doar cu mandat scris de la terapeut, pe documentele terapeutului, cu banii ținuți separat și borderou zilnic de predare semnat.
- **Programări și GDPR:** recepția vede doar ce îi trebuie pentru programare (nume, oră, terapeut). Fișele rămân la terapeut.
- **Acte:** contract de muncă, REVISAL, fișa postului, medicina muncii, instruire SSM și PSI, înainte de prima zi.
