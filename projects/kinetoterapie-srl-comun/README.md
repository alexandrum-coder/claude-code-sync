# Cabinet kinetoterapie: PFA + PFI + SRL comun 50/50

## Documente (de folosit și de trimis)
- `documente/01-plan-implementare.docx` / `.pdf`: planul complet, secțiunile 0–15
- `documente/02-riscuri-si-recomandari.docx` / `.pdf`: analiza riscurilor și modificările minime
- `documente/03-prompt-optimizat.docx` / `.pdf`: promptul corectat, pentru Claude
- `documente/04-checklist-pfa-pfi.docx` / `.pdf`: checklistul cronologic pentru A (PFA) și B (PFI)
- `documente/05-trecere-pfa-srl.docx` / `.pdf`: taxele lui A la PFA și trecerea la SRL în 2027: calcul, treptele CAS, plusuri și minusuri, checklist
- `mockup/index.html`: explainer interactiv al modelului de cabinet comun, cu trei pagini: fluxul banilor (calculator, quiz, recepția ca opțiune), actele și îndatoririle fiecărui terapeut, checklistul în ordine
- `mockup-a/index.html`: artifact separat pentru A: taxele la PFA (calculator, treptele CAS, soluții, colaborarea pe procent), comparația cu SRL-ul, cum circulă banii lunar, checklistul trecerii

## Surse de lucru
- `surse-md/*.md`: textele din care se generează documentele
- `surse-md/build-docs.js`: regenerează fișierele .docx (`node surse-md/build-docs.js`); PDF-urile se obțin cu LibreOffice
- `surse-md/checklist-data.js`: sursa unică a checklistului; `node surse-md/build-checklist.js` actualizează `checklist-pfa-pfi.md` și datele din mockup
- `surse-md/trecere-data.js`: sursa paginii și a documentului despre trecerea la SRL; `node surse-md/build-trecere.js`, apoi `node surse-md/build-docs.js 05`
