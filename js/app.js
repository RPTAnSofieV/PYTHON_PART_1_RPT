/* Python in de klas: theorie en oefeningen */
'use strict';
{

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const dur=ms=>{const s=Math.max(0,Math.round(ms/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60;return h?h+':'+pad(m)+':'+pad(r):m+':'+pad(r)};
const clock=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

function hl(src){
  const re=/(f?"[^"\n]*"|f?'[^'\n]*')|(#.*)|(\b\d+(?:\.\d+)?\b)|(\b(?:print|input|type|str|int|float)\b)(?=\s*\()|(\b(?:True|False|if|while|class)\b)/g;
  let out='',last=0,m;
  while((m=re.exec(src))){out+=esc(src.slice(last,m.index));const cls=m[1]?'s':m[2]?'c':m[3]?'n':m[4]?'f':'k';out+=`<span class="hl-${cls}">${esc(m[0])}</span>`;last=re.lastIndex}
  return out+esc(src.slice(last));
}
$$('pre[data-hl]').forEach(p=>p.innerHTML=hl(p.textContent));

/* ---------- normalisation ---------- */
const nWord=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim().replace(/\s+/g,' ').replace(/^["']|["']$/g,'').replace(/[.!]+$/,'').trim();
const nOut=s=>String(s).replace(/\s+$/,'').replace(/^\s+/,'');
function nCode(s){let o='',q=null;for(const ch of String(s).trim()){if(q){o+=ch==="'"&&q==="'"?'"':ch;if(ch===q)q=null}else if(ch==='"'||ch==="'"){q=ch;o+='"'}else if(!/\s/.test(ch))o+=ch}return o}
const KW=['False','None','True','and','as','assert','async','await','break','class','continue','def','del','elif','else','except','finally','for','from','global','if','import','in','is','lambda','nonlocal','not','or','pass','raise','return','try','while','with','yield'];
const validName=n=>/^[A-Za-z_][A-Za-z0-9_]*$/.test(n)&&!KW.includes(n);
const assign=(val)=>a=>{const m=a.trim().match(/^([^=\s]+)\s*=\s*(.+)$/);return !!m&&validName(m[1])&&val.includes(m[2].trim())};

/* ---------- exercise data ---------- */
const TF=['Juist','Fout'];
const L={t1l1:'T1 L1',t1l2:'T1 L2',t2l1:'T2 L1',t3l1:'T3 L1'};
const def1=['programma','programmeertaal','Python','programmeeromgeving','IDE','Thonny','editor','shell','syntax'];
const def2=['geheel getal','kommagetal','datatype','int','float','operator'];
const def3=['variabele','assignment statement','toekenningsoperator','concatenatie','f-string','datatype'];
const def4=['invoer','uitvoer','input()','argument','string'];
const mt=(q,opts,ans)=>({t:'mc',q,opts,a:opts.indexOf(ans)});
const tf=(q,juist,hint)=>({t:'mc',q,opts:TF,a:juist?0:1,hint});
const tx=(q,a,mode='word',extra={})=>({t:'tx',q,a:[].concat(a),mode,...extra});
const IV='int',FL='float';

const EX=[
/* T1 L1 */
{id:'t1l1-a',les:'t1l1',nr:'1.1.0',titel:'Begrippen koppelen',intro:'Kies bij elke uitleg het juiste begrip.',items:[
 mt('Een reeks instructies die een computer uitvoert om een taak te volbrengen.',def1,'programma'),
 mt('Een taal waarmee je instructies aan een computer geeft.',def1,'programmeertaal'),
 mt('Een programmeertaal die duidelijke en eenvoudig leesbare code gebruikt.',def1,'Python'),
 mt('Een programma waarin je code kunt schrijven, uitvoeren en controleren.',def1,'programmeeromgeving'),
 mt('Afkorting voor een programmeeromgeving met alle hulpmiddelen om een programma te maken en uit te voeren.',def1,'IDE'),
 mt('Een eenvoudige IDE waarin je programma\'s in Python schrijft en uitvoert.',def1,'Thonny'),
 mt('Het deel van de programmeeromgeving waarin je code schrijft en bewaart.',def1,'editor'),
 mt('Het deel waarin je meteen Python-instructies uitvoert en de resultaten ziet.',def1,'shell'),
 mt('De schrijfregels waaraan code moet voldoen zodat de computer ze begrijpt.',def1,'syntax')]},
{id:'t1l1-b',les:'t1l1',nr:'1.1.1',titel:'Thonny verkennen',intro:'Denk aan het venster van Thonny.',items:[
 mt('Waar schrijf je je instructies?',['in de editor','in de shell','op de groene knop'],'in de editor'),
 mt('Waar verschijnt het resultaat?',['in de editor','in de shell'],'in de shell'),
 mt('Waarvoor dient de groene knop?',['de code uitvoeren (runnen)','het programma opslaan','het programma stoppen'],'de code uitvoeren (runnen)'),
 mt('Wat gebeurt er als je op de STOP-knop klikt?',['Het programma stopt.','De code wordt gewist.','Thonny wordt afgesloten.'],'Het programma stopt.'),
 mt('Is Thonny een programmeertaal of een programmeeromgeving?',['een programmeertaal','een programmeeromgeving'],'een programmeeromgeving')]},
{id:'t1l1-c',les:'t1l1',nr:'1.1.1',titel:'Hello World voorspellen',intro:'Bekijk de code en beantwoord de vragen.',items:[
 tx('Welke tekst verschijnt er op het scherm? Typ hem precies over.','Hello World!','out',{code:'print("Hello World!")'}),
 mt('Waar verschijnt die tekst?',['in de editor','in de shell'],'in de shell'),
 mt('Zijn de aanhalingstekens zichtbaar in de uitvoer?',['Ja','Nee'],'Nee')]},
{id:'t1l1-d',les:'t1l1',nr:'1.1.3',titel:'IDE en syntax',intro:'Vul het ontbrekende woord in.',items:[
 tx('De I van IDE staat voor …','integrated'),
 tx('De D van IDE staat voor …','development'),
 tx('De E van IDE staat voor …','environment'),
 tx('In het Nederlands heet een IDE een geïntegreerde …','ontwikkelomgeving'),
 tx('De regels die bepalen hoe code correct geschreven moet worden, noemen we de … van een programmeertaal.',['syntax','syntaxis']),
 tx('In de les werken we met de programmeertaal …','python'),
 tx('In de les werken we met de programmeeromgeving …','thonny')]},
{id:'t1l1-e',les:'t1l1',nr:'1.1.4',titel:'Juist of fout?',intro:'Is de uitspraak juist of fout?',items:[
 tf('Python is een IDE.',false,'Python is een programmeertaal. Thonny is een IDE.'),
 tf('Thonny helpt je code schrijven en uitvoeren.',true),
 tf('Syntax betekent de schrijfregels van een programmeertaal.',true),
 tf('De uitvoer verschijnt in de editor.',false,'Kijk waar >>> staat.'),
 tf('Java en JavaScript zijn ook programmeertalen.',true),
 tf('Thonny is een programmeertaal.',false)]},

/* T1 L2 */
{id:'t1l2-a',les:'t1l2',nr:'1.2.0',titel:'Begrippen koppelen',intro:'Kies bij elke uitleg het juiste begrip.',items:[
 mt('Een getal zonder cijfers na de komma.',def2,'geheel getal'),
 mt('Een getal met cijfers na de komma. In Python gebruik je hiervoor een punt.',def2,'kommagetal'),
 mt('Het soort waarde waarmee Python werkt, bv. een geheel getal, kommagetal of tekst.',def2,'datatype'),
 mt('Het datatype dat Python gebruikt voor gehele getallen.',def2,'int'),
 mt('Het datatype dat Python gebruikt voor kommagetallen.',def2,'float'),
 mt('Een teken waarmee Python een bewerking uitvoert.',def2,'operator')]},
{id:'t1l2-b',les:'t1l2',nr:'1.2.1',titel:'int of float?',intro:'Welk datatype heeft deze waarde?',items:
 [['8',IV],['8.0',FL],['-12',IV],['3.5',FL],['0',IV],['0.0',FL],['100',IV],['-2.75',FL]].map(([v,a])=>mt('',[IV,FL],a)).map((it,i)=>(it.code=['8','8.0','-12','3.5','0','0.0','100','-2.75'][i],it))},
{id:'t1l2-c',les:'t1l2',nr:'1.2.1',titel:'Voorspel het resultaat',intro:'Wat verschijnt er op het scherm? Let op: delen met / geeft altijd een kommagetal.',items:
 [['print(14 - 5)','9'],['print(6 * 4)','24'],['print(17 + 8)','25'],['print(20 / 5)','4.0'],['print(7 / 2)','3.5'],['print(10 / 4)','2.5'],['print(3 * 1.5)','4.5']].map(([c,a])=>tx('Uitvoer:',a,'out',{code:c,hint:a.includes('.')?'Kijk of het resultaat een int of een float is.':''}))},
{id:'t1l2-d',les:'t1l2',nr:'1.2.2',titel:'Welk datatype levert het op?',intro:'Kies het datatype van het resultaat.',items:
 [['14 - 5',IV],['6 * 4',IV],['20 / 5',FL],['7 / 2',FL],['4.5 + 2',FL],['12 / 4',FL]].map(([c,a])=>Object.assign(mt('',[IV,FL],a),{code:c}))},
{id:'t1l2-e',les:'t1l2',nr:'1.2.3',titel:'Vul de begrippen in',intro:'Vul het ontbrekende woord in.',items:[
 tx('Een geheel getal is een getal zonder cijfers na de …','komma'),
 tx('Het Engelse woord voor een geheel getal is …','integer'),
 tx('In Python wordt integer afgekort tot …','int'),
 tx('Een getal met cijfers na de komma noemen we een kommagetal of een … getal.','decimaal'),
 tx('In Python heeft een kommagetal het datatype …','float'),
 tx('Python gebruikt bij een kommagetal een … in plaats van een komma.','punt'),
 tx('Deel je in Python twee gehele getallen met /, dan is het resultaat altijd van het datatype …','float')]},
{id:'t1l2-f',les:'t1l2',nr:'1.2.3',titel:'Rekenkundige operatoren',intro:'Welk teken gebruik je in Python?',items:[
 mt('Optellen',['+','-','*','/','x',':'],'+'),
 mt('Aftrekken',['+','-','*','/','x',':'],'-'),
 mt('Vermenigvuldigen',['+','-','*','/','x',':'],'*'),
 mt('Delen',['+','-','*','/','x',':'],'/')]},
{id:'t1l2-g',les:'t1l2',nr:'1.2.3',titel:'Correct of foutmelding?',intro:'Geeft deze instructie in de shell een correct resultaat of een foutmelding?',items:
 [['8+4',0],['8 + 4',0],['2 5 + 4',1],['25 + 4',0],['25+4',0],['1 2+4',1]].map(([c,a])=>({t:'mc',q:'',code:c,opts:['correct','foutmelding'],a,hint:a?'':'Spaties rond een rekenteken mogen.'}))},
{id:'t1l2-h',les:'t1l2',nr:'1.2.4',titel:'Verbeter de code',intro:'Elke regel bevat één fout. Typ de verbeterde regel.',items:[
 tx('Verbetering:','print(4.5 + 2)','code',{code:'print(4,5 + 2)',hint:'Hoe schrijf je een kommagetal in Python?'}),
 tx('Verbetering:','print(6 * 3)','code',{code:'print(6 x 3)',hint:'Welk teken is "maal" in Python?'}),
 tx('Verbetering:','print(12 / 4)','code',{code:'print(12 : 4)',hint:'Welk teken is "gedeeld door"?'}),
 tx('Verbetering:','print(25 + 4)','code',{code:'print(2 5 + 4)',hint:'Mag er een spatie tussen twee cijfers?'})]},
{id:'t1l2-i',les:'t1l2',nr:'1.2.5',titel:'Codeer zelf: delen en datatype',py:true,
 opdracht:'Schrijf twee regels code. De eerste toont het resultaat van 7 gedeeld door 2. De tweede toont het datatype van dat resultaat.',start:'',
 tests:[{inp:[],check:(p,c)=>!p.includes('3.5')?'Ik zie 3.5 niet in de uitvoer. Gebruik print(7 / 2).':!p.includes("<class 'float'>")?"Ik zie het datatype niet. Gebruik print(type(7 / 2)).":''}]},

/* T2 L1 */
{id:'t2l1-a',les:'t2l1',nr:'2.1.0',titel:'Begrippen koppelen',intro:'Kies bij elke uitleg het juiste begrip.',items:[
 mt('Een benoemde plaats in het geheugen waarin een waarde bewaard wordt.',def3,'variabele'),
 mt('Een regel code die een waarde in een variabele stopt, bv. naam = "Lotte".',def3,'assignment statement'),
 mt('Het =-teken: "stop de waarde rechts in de variabele links".',def3,'toekenningsoperator'),
 mt('Tekst aan elkaar plakken met een +.',def3,'concatenatie'),
 mt('Een string met een f ervoor, waarin je variabelen tussen { } zet.',def3,'f-string'),
 mt('Het soort waarde, zoals str, int, float of bool.',def3,'datatype')]},
{id:'t2l1-b',les:'t2l1',nr:'2.1.1',titel:'Voorspel de uitvoer',intro:'Lees de code. Wat toont elke print? Typ de uitvoer precies over.',
 items:(()=>{const code=`naam = "Martha"
leeftijd = 14
print("Hallo", naam)
print("naam")
leeftijd = 15
print("Martha is", leeftijd, "jaar.")
print("Hallo" + naam)
punten = 12
punten = punten + 3
print(f"{naam} heeft {punten} punten.")`;return [tx('Eerste print:','Hallo Martha','out',{code}),tx('Tweede print:','naam','out'),tx('Derde print:','Martha is 15 jaar.','out',{hint:'Welke waarde zit er op dat moment in leeftijd?'}),tx('Vierde print:','HalloMartha','out',{hint:'Zet + een spatie tussen de stukken?'}),tx('Vijfde print:','Martha heeft 15 punten.','out')]})()},
{id:'t2l1-c',les:'t2l1',nr:'2.1.3',titel:'Kijkblad: wat is een variabele?',intro:'Vul het ontbrekende woord in.',items:[
 tx('Een variabele is als een doos met een …','etiket'),
 tx('Op het etiket staat de …','naam'),
 tx('In de doos zit de …','waarde'),
 tx('Elke variabele heeft een naam, een waarde en een …','datatype'),
 tx('Bij naam = "Lotte" stopt het =-teken de waarde … in de variabele links.','rechts'),
 tx('We weten: naam = "Lotte". Wat toont print(naam)?','Lotte','out'),
 tx('We weten: naam = "Lotte". Wat toont print("naam")?','naam','out'),
 tx('Een kommagetal schrijf je in Python met een …','punt'),
 tx('Met welke functie vraag je het datatype op? (alleen de naam)',['type','type()'])]},
{id:'t2l1-d',les:'t2l1',nr:'2.1.3',titel:'Welk datatype?',intro:'Kies het datatype van de waarde.',items:
 [['naam = "Lotte"','str'],['leeftijd = 15','int'],['lengte = 1.68','float'],['is_leerling = True','bool'],['tekst = "15"','str'],['aantal = 42','int'],['prijs = 3.5','float'],['klaar = False','bool']].map(([c,a])=>Object.assign(mt('',['str','int','float','bool'],a),{code:c}))},
{id:'t2l1-e',les:'t2l1',nr:'2.1.3',titel:'Geldige namen',intro:'Is dit een geldige naam voor een variabele?',items:
 [['voornaam',0],['2klas',1,'begint met een cijfer'],['punten wiskunde',1,'bevat een spatie'],['_teller',0],['voor-naam',1,'een streepje mag niet'],['class',1,'een woord van Python zelf'],['aantal_broers',0],['3d_film',1,'begint met een cijfer'],['mijn score',1,'bevat een spatie'],['while',1,'een woord van Python zelf']].map(([c,a])=>({t:'mc',q:'',code:c,opts:['geldig','ongeldig'],a,hint:a?'Kijk goed: begint de naam met een cijfer, staat er een spatie of streepje in, of is het een woord van Python?':'Letters, cijfers en _ mogen, zolang de naam niet met een cijfer begint.'}))},
{id:'t2l1-f',les:'t2l1',nr:'2.1.3',titel:'Een nieuwe waarde',intro:'Volg de code regel per regel.',items:[
 tx('Wat toont de eerste print?','12','out',{code:'punten = 12\nprint(punten)\npunten = 17\nprint(punten)\npunten = punten + 1\nprint(punten)'}),
 tx('Wat toont de tweede print?','17','out'),
 tx('Wat toont de derde print?','18','out'),
 mt('Wat gebeurt er met de oude waarde als een variabele een nieuwe waarde krijgt?',['Ze wordt overschreven: de oude waarde is weg.','Ze blijft bewaard naast de nieuwe.','Ze wordt opgeteld bij de nieuwe.'],'Ze wordt overschreven: de oude waarde is weg.'),
 mt('Wat rekent Python eerst uit bij punten = punten + 1?',['het rechterdeel','het linkerdeel'],'het rechterdeel')]},
{id:'t2l1-g',les:'t2l1',nr:'2.1.4',titel:'Juist of fout?',intro:'Is de uitspraak juist of fout?',items:[
 tf('Een variabele is een gelabelde plaats in het computergeheugen.',true),
 tf('Een variabele kan verschillende waarden tegelijk bevatten.',false),
 tf('Een nieuwe waarde overschrijft de oude waarde.',true),
 tf('Een variabele bewaart de volledige berekening.',false,'Wat wordt er bewaard: de berekening of het resultaat?'),
 tf('De opgeslagen waarde heeft een datatype.',true),
 tf('Een duidelijke naam verhoogt de leesbaarheid van de code.',true),
 tf('Het woord while mag als variabelenaam gebruikt worden.',false),
 tf('Een variabelenaam mag spaties bevatten.',false),
 tf('Een toekenning bevat één enkel isgelijkteken.',true),
 tf('Links van het isgelijkteken staat de waarde.',false),
 tf('Een string moet tussen aanhalingstekens staan.',true),
 tf('Een variabelenaam mag met een cijfer beginnen.',false),
 tf('Een variabelenaam mag een laag streepje (_) bevatten.',true),
 tf('Het woord if mag als variabelenaam worden gebruikt.',false)]},
{id:'t2l1-h',les:'t2l1',nr:'2.1.4',titel:'Verbeter de toekenning',intro:'Elke regel bevat een fout. Typ de verbeterde regel.',items:[
 tx('Verbetering:','leeftijd = 15','code',{code:'15 = leeftijd',hint:'Wat staat links van het =-teken?'}),
 tx('Verbetering:','voornaam = "Lina"','code',{code:'voornaam = Lina',hint:'Hoe schrijf je tekst?'}),
 {t:'tx',q:'Verbetering (kies zelf een goede naam):',code:'eerste getal = 10',mode:'fn',fn:assign(['10']),hint:'Een naam mag geen spatie bevatten.'},
 {t:'tx',q:'Verbetering (kies zelf een goede naam):',code:'2de_getal = 20',mode:'fn',fn:assign(['20']),hint:'Een naam mag niet met een cijfer beginnen.'},
 {t:'tx',q:'Verbetering (kies zelf een goede naam):',code:'if = 5',mode:'fn',fn:assign(['5']),hint:'if is een gereserveerd woord.'},
 {t:'tx',q:'Verbetering:',code:'prijs = 3,50',mode:'fn',fn:a=>['prijs=3.5','prijs=3.50'].includes(nCode(a)),hint:'Punt of komma?'}]},
{id:'t2l1-i',les:'t2l1',nr:'2.1.5',titel:'De toekenning',intro:'Vul het ontbrekende woord in.',items:[
 tx('Een instructie waarmee we een waarde aan een variabele toekennen, noemen we een …','toekenning'),
 tx('De Engelse benaming hiervoor is …','assignment statement'),
 tx('Een toekenning herken je aan één enkel …',['isgelijkteken','is-gelijkteken','gelijkteken','=','=-teken']),
 tx('Links van dit teken staat de …',['variabele','naam','naam van de variabele']),
 tx('Rechts van dit teken staat de …','waarde'),
 tx('De waarde wordt toegekend van rechts naar …','links'),
 tx('Een string moet tussen … staan.',['aanhalingstekens','aanhalingsteken']),
 tx('Staat er rechts een berekening, dan wordt alleen het … in de variabele bewaard.',['resultaat','eindresultaat'])]},
{id:'t2l1-j',les:'t2l1',nr:'2.1.3',titel:'Tekst en variabelen printen',intro:'We gaan uit van: naam = "Lotte" en leeftijd = 15.',items:[
 tx('Wat toont print("Hallo" + naam)?','HalloLotte','out',{hint:'Plakt + er een spatie tussen?'}),
 mt('Waarom geeft print(naam + " is " + leeftijd + " jaar.") een fout?',['Met + plak je alleen tekst aan tekst, en leeftijd is een int.','Er ontbreekt een spatie.','leeftijd is een woord van Python zelf.'],'Met + plak je alleen tekst aan tekst, en leeftijd is een int.'),
 tx('Schrijf de verbeterde regel met + en str():','print(naam + " is " + str(leeftijd) + " jaar.")','code'),
 tx('Tekst aan elkaar plakken met + heet …','concatenatie'),
 tx('Bij een f-string zet je een … vóór de aanhalingstekens.','f'),
 tx('Bij een f-string zet je de variabelen tussen …',['accolades','{ }','{}','accolades { }']),
 mt('Bij welke manier komen er automatisch spaties tussen de stukken?',['met +','met komma\'s','met een f-string'],'met komma\'s')]},
{id:'t2l1-k',les:'t2l1',nr:'2.1.5',titel:'Codeer zelf: Noor heeft 2 broers',py:true,
 opdracht:'Laat het programma de zin "Noor heeft 2 broers." drie keer printen: één keer met +, één keer met komma\'s en één keer met een f-string. Gebruik de variabelen, typ Noor en 2 niet zelf in de zin.',
 start:'voornaam = "Noor"\naantal_broers = 2\n',
 tests:[{inp:[],check:(p,c)=>{const n=p.split('\n').filter(l=>l.trim()==='Noor heeft 2 broers.').length;
  if(n<3)return `Ik zie de zin "Noor heeft 2 broers." ${n} keer, maar ze moet er 3 keer staan. Let op spaties en het punt.`;
  if(!/str\s*\(\s*aantal_broers\s*\)/.test(c))return 'Bij de manier met + heb je str(aantal_broers) nodig.';
  if(!/\bf["']/.test(c))return 'Gebruik ook een f-string: f"{voornaam} …".';
  if(!/print\([^)\n]*voornaam\s*,/.test(c))return 'Gebruik ook een print met komma\'s: print(voornaam, "heeft", …).';
  if(/["'][^"'\n]*Noor/.test(c.split('\n').slice(2).join('\n')))return 'Typ Noor niet zelf in de zin, gebruik de variabele voornaam.';
  return ''}}]},
{id:'t2l1-l',les:'t2l1',nr:'2.1.5',titel:'Codeer zelf: de temperatuur',py:true,
 opdracht:'Maak de variabele temperatuur en ken er de waarde 18.5 aan toe. Print daarna een betekenisvolle zin met de temperatuur op drie manieren: met +, met komma\'s en met een f-string.',
 start:'',
 tests:[{inp:[],check:(p,c)=>{
  if(!/temperatuur\s*=\s*18\.5\b/.test(c))return 'Maak eerst de variabele: temperatuur = 18.5';
  const n=p.split('\n').filter(l=>l.includes('18.5')&&l.trim()!=='18.5').length;
  if(n<3)return `Ik zie maar ${n} zin(nen) met 18.5. Print 3 volledige zinnen.`;
  if(!/str\s*\(\s*temperatuur\s*\)/.test(c))return 'Bij de manier met + heb je str(temperatuur) nodig.';
  if(!/\bf["']/.test(c))return 'Gebruik ook een f-string.';
  if(!/print\([^\n]*,[^\n]*\)/.test(c))return 'Gebruik ook een print met komma\'s.';
  return ''}}]},

/* T3 L1 */
{id:'t3l1-a',les:'t3l1',nr:'3.1.0',titel:'Begrippen koppelen',intro:'Kies bij elke uitleg het juiste begrip.',items:[
 mt('informatie die de gebruiker aan het programma geeft',def4,'invoer'),
 mt('informatie die een programma op het scherm toont',def4,'uitvoer'),
 mt('een functie die de gebruiker iets laat intypen',def4,'input()'),
 mt('de waarde tussen de haakjes van een functie',def4,'argument'),
 mt('het datatype voor tekst',def4,'string')]},
{id:'t3l1-b',les:'t3l1',nr:'3.1.1',titel:'Voorspel de uitvoer',intro:'De gebruiker typt na elkaar: Lotte, Peeters en 15. Wat toont elke print?',
 items:(()=>{const code=`naam = input("Wat is je voornaam? ")
achternaam = input("Wat is je achternaam? ")
print("Hallo " + naam)
print("naam")
print(naam + achternaam)
leeftijd = input("Hoe oud ben je? ")
print("Volgend jaar ben je " + leeftijd + "1")
print(f"{naam} {achternaam} is {leeftijd} jaar.")`;return [tx('Wat verschijnt er als allereerste op het scherm?','Wat is je voornaam?','out',{code}),tx('Eerste print:','Hallo Lotte','out'),tx('Tweede print:','naam','out',{hint:'Let op de aanhalingstekens.'}),tx('Derde print:','LottePeeters','out',{hint:'Plakt + er een spatie tussen?'}),tx('Vierde print:','Volgend jaar ben je 151','out',{hint:'input() geeft altijd tekst. Rekent Python met tekst?'}),tx('Vijfde print:','Lotte Peeters is 15 jaar.','out')]})()},
{id:'t3l1-c',les:'t3l1',nr:'3.1.3',titel:'Vul de ontbrekende woorden in',intro:'Kies uit: haakjes · aanhalingstekens · input() · argument · toetsenbord · variabele · string · Enter',items:[
 tx('Met de functie … kan een programma informatie aan de gebruiker vragen.',['input()','input']),
 tx('De gebruiker voert het antwoord in met het …','toetsenbord'),
 tx('Na het invoeren drukt de gebruiker op …','enter'),
 tx('De vraag staat tussen haakjes en …','aanhalingstekens'),
 tx('De vraag is het … van de functie input().','argument'),
 tx('Om het antwoord later te gebruiken, bewaren we het in een …','variabele'),
 tx('Wat de gebruiker ook intypt, input() levert altijd een … op.',['string','str'])]},
{id:'t3l1-d',les:'t3l1',nr:'3.1.3',titel:'Onderzoek de code',intro:'Denk aan de code van 3.1.1.',items:[
 mt('Waarom staat er een spatie na het vraagteken in input("Wat is je voornaam? ")?',['Anders plakt het antwoord meteen tegen de vraag aan.','Anders geeft Python een foutmelding.','Zonder spatie wacht het programma niet.'],'Anders plakt het antwoord meteen tegen de vraag aan.'),
 mt('Waarom verschijnt bij print("naam") het woord naam en niet Lotte?',['Door de aanhalingstekens is "naam" gewone tekst.','Omdat de variabele naam leeg is.','Omdat print() geen variabelen kan tonen.'],'Door de aanhalingstekens is "naam" gewone tekst.'),
 tx('Schrijf een verbeterde regel voor print(naam + achternaam), met een spatie tussen voor- en achternaam (gebruik +):','print(naam + " " + achternaam)','code'),
 mt('Waarom verschijnt "Volgend jaar ben je 151" en niet 16?',['leeftijd is een string; met + worden "15" en "1" aan elkaar geplakt.','Python rekent verkeerd.','De gebruiker typte 151.'],'leeftijd is een string; met + worden "15" en "1" aan elkaar geplakt.'),
 mt('Welk datatype heeft de variabele leeftijd?',['str','int','float','bool'],'str'),
 tx('Met welke regel toon je het datatype van leeftijd?','print(type(leeftijd))','code')]},
{id:'t3l1-e',les:'t3l1',nr:'3.1.4',titel:'Fouten verbeteren',intro:'Elke regel bevat een fout. Typ de correcte code.',items:[
 tx('Verbetering:','naam = input("Wat is jouw naam? ")','code',{code:'naam = input"Wat is jouw naam? "',hint:'Wat staat er rond de vraag van een functie?'}),
 tx('Verbetering:','naam = input("Wat is jouw naam? ")','code',{code:'naam = input(Wat is jouw naam?)',hint:'Tekst staat tussen …? En vergeet de spatie na het vraagteken niet.'}),
 tx('Verbetering:',['print("Hallo " + naam)','print("Hallo ", naam)','print("Hallo", naam)'],'code',{code:'print("Hallo " naam)'}),
 tx('Verbetering:','naam = input("Naam: ")','code',{code:'naam input("Naam: ")'}),
 tx('Verbetering:','print("Hallo " + naam)','code',{code:'print("Hallo" + naam)',hint:'Kijk naar de spatie in de tekst.'}),
 tx('Verbetering:','stad = input("Waar woon je? ")','code',{code:'stad = Input("Waar woon je? ")',hint:'Python is hoofdlettergevoelig.'}),
 tx('Verbetering:','leeftijd = input("Hoe oud ben je? ")','code',{code:'leeftijd = input("Hoe oud ben je?")',hint:'Kijk naar het einde van de vraag.'})]},
{id:'t3l1-f',les:'t3l1',nr:'3.1.4',titel:'Juist of fout?',intro:'Is de uitspraak juist of fout?',items:[
 tf('Met input() kan een programma informatie aan de gebruiker vragen.',true),
 tf('De ingevoerde waarde kan in een variabele bewaard worden.',true),
 tf('De functie input() levert altijd een string op.',true),
 tf('Wanneer de gebruiker 15 invoert, levert input() automatisch een integer op.',false),
 tf('Met + kunnen we strings samenvoegen.',true),
 tf('Met print() kunnen we de ingevoerde informatie opnieuw weergeven.',true),
 tf('input() toont het antwoord van de gebruiker automatisch nog eens op het scherm.',false,'Wat heb je nodig om iets te tonen?'),
 tf('De vraag in input() staat tussen haakjes en aanhalingstekens.',true)]},
{id:'t3l1-g',les:'t3l1',nr:'3.1.5',titel:'Codeer zelf: persoonlijke begroeting',py:true,
 opdracht:'Schrijf een programma dat de naam van de gebruiker vraagt, in een variabele bewaart en de gebruiker persoonlijk begroet (bv. Hallo Lotte!). Probeer het eerst uit met Uitvoeren.',start:'',
 tests:['Zoë','Bram'].map(n=>({inp:[n],check:(p,c)=>!/input\s*\(/.test(c)?'Gebruik input() om de naam te vragen.':!p.includes(n)?`Ik typte ${n}, maar die naam staat niet in je begroeting.`:''}))},
{id:'t3l1-h',les:'t3l1',nr:'3.1.5',titel:'Codeer zelf: favoriete schoolvak',py:true,
 opdracht:'Schrijf een programma dat naar het favoriete schoolvak vraagt, het antwoord bewaart en een volledige zin met het antwoord toont.',start:'',
 tests:['geschiedenis','wiskunde'].map(n=>({inp:[n],check:(p,c)=>!/input\s*\(/.test(c)?'Gebruik input() om de vraag te stellen.':!p.includes(n)?`Ik typte ${n}, maar dat staat niet in je zin.`:p.trim()===n?'Toon een volledige zin, niet alleen het antwoord.':''}))},
{id:'t3l1-i',les:'t3l1',nr:'3.1.5',titel:'Codeer zelf: volledige naam',py:true,
 opdracht:'Schrijf een programma dat afzonderlijk naar de voornaam en de achternaam vraagt en de volledige naam toont, met een spatie ertussen.',start:'',
 tests:[['Lotte','Peeters'],['Bram','Smet']].map(([v,a])=>({inp:[v,a],check:(p,c)=>(c.match(/input\s*\(/g)||[]).length<2?'Stel twee vragen met input().':!p.includes(v+' '+a)?`Ik typte ${v} en ${a}, maar ik zie "${v} ${a}" niet (met één spatie ertussen).`:''}))},
{id:'t3l1-j',les:'t3l1',nr:'3.1.5',titel:'Uitdaging: een grappig verhaaltje',py:true,
 opdracht:'Schrijf een programma dat naar een naam, een dier en een plaats vraagt (in die volgorde) en er een grappig verhaaltje mee toont.',start:'',
 tests:[['Lotte','giraf','Tielt'],['Sam','pinguïn','Brugge']].map(ws=>({inp:ws,check:(p,c)=>(c.match(/input\s*\(/g)||[]).length<3?'Stel drie vragen met input().':ws.some(w=>!p.includes(w))?`Ik typte ${ws.join(', ')}, maar niet alles staat in je verhaaltje.`:''}))}
];
const BYID=Object.fromEntries(EX.map(e=>[e.id,e]));

/* ---------- day log ---------- */
const DKEY='pyles-dag-'+today();
let LOG=store.get(DKEY,{});
const saveLog=()=>store.set(DKEY,LOG);
const rec=id=>LOG[id];
function startRec(id){if(!LOG[id]){LOG[id]={start:Date.now(),pog:0,done:false};saveLog()}}

/* ---------- render exercises ---------- */
function chipFor(id){const r=rec(id);if(!r||(!r.pog&&!r.done))return '<span class="chip">Nog niet gemaakt</span>';
 if(r.done)return `<span class="chip ok">Juist na ${r.pog} ${r.pog===1?'poging':'pogingen'} · ${dur(r.end-r.start)}</span>`;
 return `<span class="chip busy">Bezig · ${r.pog} ${r.pog===1?'poging':'pogingen'}</span>`}
function itemHTML(e,it,i){
 const name=`${e.id}-${i}`;let ctl='';
 if(it.t==='mc'){
  ctl=it.opts.length>4?`<select data-i="${i}" aria-label="Antwoord"><option value="">Kies …</option>${it.opts.map((o,k)=>`<option value="${k}">${esc(o)}</option>`).join('')}</select>`
   :`<div class="pills" role="radiogroup">${it.opts.map((o,k)=>`<label><input type="radio" name="${name}" value="${k}" data-i="${i}">${esc(o)}</label>`).join('')}</div>`;
 }else ctl=`<input type="text" data-i="${i}" class="${it.mode==='code'||it.mode==='fn'?'code':''}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Antwoord">`;
 return `<div class="item" data-i="${i}">${it.q?`<div class="q">${esc(it.q)}</div>`:'<div class="q"></div>'}${it.code?`<pre class="c">${hl(it.code)}</pre>`:''}${ctl}<div class="hint" hidden></div></div>`;
}
function pyHTML(e){
 const inp=(e.tests[0].inp||[]).join('\n');
 return `<p class="intro" style="color:var(--ink)">${esc(e.opdracht)}</p>
 <div class="ide"><div><div class="lab">Editor · main.py</div><textarea class="code" spellcheck="false" autocapitalize="off" aria-label="Code">${esc(e.start||'')}</textarea></div>
 <div class="side"><label class="lab">Wat de gebruiker intypt (één antwoord per regel)<textarea class="inp" spellcheck="false" aria-label="Invoer">${esc(inp)}</textarea></label>
 <div class="lab">Shell</div><pre class="shell" aria-live="polite"></pre></div></div>`;
}
function cardHTML(e){
 return `<div class="oef" id="o-${e.id}" data-id="${e.id}"><button class="top" aria-expanded="false"><span class="nr">${e.nr}</span><span class="tt">${esc(e.titel)}</span><span class="cw">${chipFor(e.id)}</span></button>
 <div class="body">${e.py?pyHTML(e):`<p class="intro">${esc(e.intro)}</p>${e.items.map((it,i)=>itemHTML(e,it,i)).join('')}`}
 <div class="acts">${e.py?'<button class="btn sec run">▶ Uitvoeren</button>':''}<button class="btn chk">Controleer</button><button class="btn sec again" hidden>Nog eens oefenen</button><span class="msg" role="status"></span></div></div></div>`;
}
for(const k of Object.keys(L)){
 const pane=$(`#L-${k} .pane[data-p=oefeningen]`);
 pane.innerHTML=`<div class="olist">${EX.filter(e=>e.les===k).sort((a,b)=>a.nr.localeCompare(b.nr)).map(cardHTML).join('')}</div>`;
}
function refreshChip(id){const c=$(`#o-${id} .cw`);if(c)c.innerHTML=chipFor(id);updCount()}

function lockIfDone(card){
 const r=rec(card.dataset.id);if(!r||!r.done)return;
 card.querySelectorAll('input,select,textarea').forEach(x=>x.disabled=true);
 card.querySelector('.chk').disabled=true;card.querySelector('.again').hidden=false;
}
$$('.oef').forEach(lockIfDone);

document.addEventListener('click',ev=>{
 const top=ev.target.closest('.oef>button.top');
 if(top){const card=top.parentElement;const open=card.classList.toggle('open');top.setAttribute('aria-expanded',open);if(open)startRec(card.dataset.id);return}
 const chk=ev.target.closest('.chk');if(chk){check(chk.closest('.oef'));return}
 const run=ev.target.closest('.run');if(run){runOnly(run.closest('.oef'));return}
 const ag=ev.target.closest('.again');if(ag){const card=ag.closest('.oef');card.querySelectorAll('input,select,textarea').forEach(x=>{x.disabled=false});card.querySelectorAll('.item').forEach(x=>x.classList.remove('good','wrong'));card.querySelectorAll('input[type=text]').forEach(x=>x.value='');card.querySelectorAll('input[type=radio]').forEach(x=>x.checked=false);card.querySelectorAll('select').forEach(x=>x.value='');card.querySelector('.chk').disabled=false;card.dataset.practice='1';ag.hidden=true;card.querySelector('.msg').textContent='Oefenmodus: je resultaat van vandaag blijft bewaard.';card.querySelector('.msg').className='msg'}
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Tab'&&ev.target.matches('textarea.code')){ev.preventDefault();const t=ev.target,s=t.selectionStart;t.value=t.value.slice(0,s)+'    '+t.value.slice(t.selectionEnd);t.selectionStart=t.selectionEnd=s+4}
 if(ev.key==='Enter'&&ev.target.matches('.item input[type=text]')){ev.preventDefault();check(ev.target.closest('.oef'))}
});

function answerOf(card,i,it){
 if(it.t==='mc'){const s=card.querySelector(`select[data-i="${i}"]`);if(s)return s.value;const r=card.querySelector(`input[data-i="${i}"]:checked`);return r?r.value:''}
 return card.querySelector(`input[data-i="${i}"]`).value;
}
function isRight(it,v){
 if(it.t==='mc')return +v===it.a;
 if(it.mode==='fn')return it.fn(v);
 if(it.mode==='out')return it.a.some(a=>nOut(a)===nOut(v));
 if(it.mode==='code')return it.a.some(a=>nCode(a)===nCode(v));
 return it.a.some(a=>nWord(a)===nWord(v));
}
function finish(card,ok,text,sol){
 const id=card.dataset.id,msg=card.querySelector('.msg'),r=rec(id),practice=card.dataset.practice;
 if(!practice&&!r.done){r.pog++;if(sol)r.sol=sol;if(ok){r.done=true;r.end=Date.now()}saveLog();refreshChip(id)}
 if(ok){msg.className='msg ok';msg.textContent=practice?'Juist!':`Helemaal juist! (${r.pog} ${r.pog===1?'poging':'pogingen'}, ${dur(r.end-r.start)})`;
  card.querySelectorAll('input,select,textarea').forEach(x=>x.disabled=true);card.querySelector('.chk').disabled=true;card.querySelector('.again').hidden=false}
 else{msg.className='msg bad';msg.textContent=text}
}
function check(card){
 const e=BYID[card.dataset.id];startRec(e.id);
 if(e.py)return checkPy(card,e);
 const vals=e.items.map((it,i)=>answerOf(card,i,it));
 const msg=card.querySelector('.msg');
 if(vals.some(v=>String(v).trim()==='')){msg.className='msg bad';msg.textContent='Vul eerst alles in. Dit telt nog niet als poging.';return}
 let wrong=0;
 e.items.forEach((it,i)=>{const el=card.querySelector(`.item[data-i="${i}"]`),ok=isRight(it,vals[i]);el.classList.toggle('good',ok);el.classList.toggle('wrong',!ok);
  const h=el.querySelector('.hint');h.hidden=ok||!it.hint;h.textContent=it.hint||'';if(!ok)wrong++;
  if(ok)el.querySelectorAll('input,select').forEach(x=>x.disabled=true)});
 finish(card,!wrong,`${wrong} ${wrong===1?'antwoord is':'antwoorden zijn'} nog niet juist. Verbeter de rode en controleer opnieuw.`,{ans:e.items.map((it,i)=>it.t==='mc'?it.opts[+vals[i]]:vals[i]),ok:e.items.map((it,i)=>isRight(it,vals[i]))});
}

/* ---------- Python in de browser ---------- */
const PYV='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const HARNESS=`
import sys
def run(code, inputs):
    trans=[]; prints=[]
    class W:
        def write(self,s):
            trans.append(s); prints.append(s); return len(s)
        def flush(self): pass
    it=iter(list(inputs))
    def _input(prompt=''):
        try: v=next(it)
        except StopIteration: raise EOFError('meer invoer gevraagd')
        trans.append(str(prompt)+v+'\\n')
        return v
    old=sys.stdout; sys.stdout=W()
    err=''
    try:
        exec(compile(code,'main.py','exec'),{'__name__':'__main__','input':_input})
    except SyntaxError as e:
        err='SyntaxError op regel %s: %s'%(e.lineno,e.msg)
    except Exception as e:
        err='%s: %s'%(type(e).__name__,e)
    finally:
        sys.stdout=old
    return [''.join(trans),''.join(prints),err]
`;
let pyP=null;
function loadPy(){
 if(!pyP)pyP=new Promise((res,rej)=>{const s=document.createElement('script');s.src=PYV+'pyodide.js';
  s.onload=()=>loadPyodide({indexURL:PYV}).then(py=>{py.runPython(HARNESS);res(py)},rej);s.onerror=()=>rej(new Error('laden mislukt'));document.head.appendChild(s)});
 pyP.catch(()=>{pyP=null});return pyP;
}
function uitleg(err){
 if(err.startsWith('SyntaxError'))return 'Schrijffout (syntax): kijk naar haakjes, aanhalingstekens, = en + op die regel.';
 if(err.startsWith('NameError'))return 'Python kent een naam niet: vergat je aanhalingstekens rond tekst, of typte je een variabele anders (hoofdletters!)?';
 if(err.startsWith('TypeError')&&err.includes('concatenate'))return 'Je plakt tekst en een getal aan elkaar met +. Gebruik str() rond het getal.';
 if(err.startsWith('EOFError'))return 'Je programma vraagt meer invoer dan er in het vak "Wat de gebruiker intypt" staat.';
 return '';
}
async function pyRun(card,code,inputs){
 const sh=card.querySelector('.shell');sh.textContent='Python wordt geladen … (de eerste keer duurt dit even)';
 let py;try{py=await loadPy()}catch(e){sh.textContent='Python kon niet geladen worden. Controleer je internetverbinding en probeer opnieuw.';return null}
 py.globals.set('_c',code);py.globals.set('_i',py.toPy(inputs));
 const pr=py.runPython('run(_c,_i)');const r=pr.toJs();pr.destroy();return {trans:r[0],prints:r[1],err:r[2]};
}
function showShell(card,r){
 const sh=card.querySelector('.shell');
 sh.innerHTML=esc('>>> %Run main.py\n'+r.trans)+(r.err?`<span class="err">${esc(r.err)}\n${esc(uitleg(r.err))}</span>`:'');
}
async function runOnly(card){
 const code=card.querySelector('textarea.code').value,inputs=card.querySelector('textarea.inp').value.split('\n').filter((l,i,a)=>l!==''||i<a.length-1);
 startRec(card.dataset.id);const r=await pyRun(card,code,inputs);if(r)showShell(card,r);
}
async function checkPy(card,e){
 const code=card.querySelector('textarea.code').value,msg=card.querySelector('.msg');
 if(!code.trim()){msg.className='msg bad';msg.textContent='Schrijf eerst code. Dit telt nog niet als poging.';return}
 card.querySelector('.chk').disabled=true;
 let fail='',last=null;
 for(const t of e.tests){const r=await pyRun(card,code,t.inp);if(!r){card.querySelector('.chk').disabled=false;return}
  showShell(card,r);last=r;if(r.err){fail='Je programma geeft een fout. '+(uitleg(r.err)||'Lees de rode melding in de shell.');break}
  const f=t.check(r.prints,code);if(f){fail=f;break}}
 card.querySelector('.chk').disabled=false;
 finish(card,!fail,fail,{code,out:last?last.trans+(last.err?last.err+'\n':''):''});
}

/* ---------- nav & routing ---------- */
const TABS=[['t1l1','T1 · L1','Thonny'],['t1l2','T1 · L2','Getallen'],['t2l1','T2 · L1','Variabelen'],['t3l1','T3 · L1','input()']];
$('#tabs').innerHTML=TABS.map(([k,a,b])=>`<a href="#${k}" data-k="${k}">${a} <small>${b}</small></a>`).join('')+`<a href="#mijn-dag" data-k="dag" class="dag">Mijn dag <span class="count" id="cnt">0</span></a>`;
for(const [k] of TABS){$(`#L-${k} .seg`).innerHTML=`<a href="#${k}">Theorie</a><a href="#${k}-oefeningen">Oefeningen</a>`}
function route(){
 let h=location.hash.slice(1)||'t1l1';let k=h,p='theorie';
 if(h==='mijn-dag')k='dag';else if(h.endsWith('-oefeningen')){k=h.replace('-oefeningen','');p='oefeningen'}
 if(!$('#L-'+k)){k='t1l1';p='theorie'}
 $$('.lesson').forEach(l=>l.classList.toggle('on',l.id==='L-'+k));
 $$('#tabs a').forEach(a=>{if(a.dataset.k===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(k!=='dag'){$$(`#L-${k} .pane`).forEach(x=>x.classList.toggle('on',x.dataset.p===p));$$(`#L-${k} .seg a`).forEach((a,i)=>a.classList.toggle('on',(i===1)===(p==='oefeningen')))}
 else renderDag();
}
addEventListener('hashchange',()=>{route();window.scrollTo({top:$('nav.tabs').offsetTop,behavior:'auto'})});
route();

/* ---------- name ---------- */
const naam=$('#naam'),klas=$('#klas');
naam.value=store.get('pyles-naam','');klas.value=store.get('pyles-klas','');
naam.addEventListener('input',()=>store.set('pyles-naam',naam.value));
klas.addEventListener('input',()=>store.set('pyles-klas',klas.value));

/* ---------- Mijn dag ---------- */
function entries(){return EX.filter(e=>LOG[e.id]&&(LOG[e.id].pog>0||LOG[e.id].done)).map(e=>({e,r:LOG[e.id]})).sort((a,b)=>(a.r.end||a.r.start)-(b.r.end||b.r.start))}
function updCount(){$('#cnt').textContent=entries().filter(x=>x.r.done).length}
function renderDag(){
 const d=new Date();$('#dagdatum').textContent=d.toLocaleDateString('nl-BE',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const en=entries(),done=en.filter(x=>x.r.done);
 $('#s-ok').textContent=done.length;$('#s-pog').textContent=en.reduce((s,x)=>s+x.r.pog,0);
 $('#s-tijd').textContent=dur(done.reduce((s,x)=>s+(x.r.end-x.r.start),0));$('#s-bezig').textContent=en.length-done.length;
 $('#logwrap').innerHTML=en.length?`<table class="log stack"><thead><tr><th>Les</th><th>Oefening</th><th>Pogingen</th><th>Tijd</th><th>Klaar om</th></tr></thead><tbody>${en.map(({e,r})=>`<tr><td>${L[e.les]}</td><td>${e.nr} ${esc(e.titel)}</td><td class="n">${r.done?r.pog:r.pog+' (nog niet juist)'}</td><td class="n">${r.done?dur(r.end-r.start):'–'}</td><td class="n">${r.done?clock(r.end):'–'}</td></tr>`).join('')}</tbody></table>`
  :'<div class="empty">Je hebt vandaag nog geen oefeningen gemaakt. Kies een les en open het tabblad Oefeningen.</div>';
}
updCount();

function buildPdf(){
 const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4'});
 const W=210,M=16,BW=W-2*M,BOT=280;const en=entries(),done=en.filter(x=>x.r.done);
 const nm=naam.value.trim()||'(naam niet ingevuld)',kl=klas.value.trim();
 const P=s=>String(s).replace(/\u2026/g,'...').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u00b7/g,'-').replace(/[^\x09\x0a\x20-\x7e\xa0-\xff]/g,'?');
 let y=0;
 const need=h=>{if(y+h>BOT){doc.addPage();y=20}};
 const para=(t,o={})=>{const size=o.size||10;doc.setFont('helvetica',o.style||'normal');doc.setFontSize(size);doc.setTextColor(...(o.color||[19,32,46]));const lh=size*0.45;for(const l of doc.splitTextToSize(P(t),o.w||BW-(o.x||0))){need(lh);doc.text(l,M+(o.x||0),y);y+=lh}};
 const code=(t,dark)=>{doc.setFont('courier','normal');doc.setFontSize(9);const lines=[];P(t).replace(/\n+$/,'').split('\n').forEach(l=>lines.push(...doc.splitTextToSize(l||' ',BW-8)));const lh=4.1;let i=0;
  while(i<lines.length){need(lh+4);const room=Math.max(1,Math.floor((BOT-y-3)/lh));const ch=lines.slice(i,i+room);const h=ch.length*lh+3.5;
   if(dark)doc.setFillColor(27,38,51);else doc.setFillColor(238,244,250);doc.roundedRect(M,y-1,BW,h,1.5,1.5,'F');
   if(dark)doc.setTextColor(230,237,245);else doc.setTextColor(19,32,46);ch.forEach((l,k)=>doc.text(l,M+4,y+3+k*lh));y+=h+2;i+=ch.length}};
 /* kop */
 doc.setFillColor(31,78,121);doc.rect(0,0,W,34,'F');
 doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(20);doc.text('Python: oefeningen van vandaag',M,16);
 doc.setFont('helvetica','normal');doc.setFontSize(11);
 doc.text(new Date().toLocaleDateString('nl-BE',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),M,25);
 doc.setTextColor(19,32,46);doc.setFontSize(12);
 y=46;doc.setFont('helvetica','bold');doc.text('Naam:',M,y);doc.setFont('helvetica','normal');doc.text(P(nm),M+16,y);
 if(kl){doc.setFont('helvetica','bold');doc.text('Klas:',130,y);doc.setFont('helvetica','normal');doc.text(P(kl),143,y)}
 y+=9;doc.setFontSize(11);
 doc.text(`${done.length} oefening(en) juist  -  ${en.reduce((s,x)=>s+x.r.pog,0)} pogingen in totaal  -  ${dur(done.reduce((s,x)=>s+(x.r.end-x.r.start),0))} gewerkt`,M,y);
 y+=10;
 /* overzichtstabel */
 const cols=[[M,'Les'],[M+18,'Oefening'],[M+112,'Pogingen'],[M+138,'Tijd'],[M+160,'Klaar om']];
 const head=()=>{doc.setFillColor(255,212,59);doc.rect(M-2,y-5.5,W-2*M+4,8,'F');doc.setTextColor(19,32,46);doc.setFont('helvetica','bold');doc.setFontSize(10);cols.forEach(([x,t])=>doc.text(t,x,y));doc.setFont('helvetica','normal');y+=8};
 head();
 if(!en.length){doc.text('Nog geen oefeningen gemaakt vandaag.',M,y+2)}
 en.forEach(({e,r},i)=>{
  doc.setFont('helvetica','normal');doc.setFontSize(10);
  const lines=doc.splitTextToSize(P(`${e.nr} ${e.titel}`),90);const h=Math.max(1,lines.length)*5+3;
  if(y+h>BOT){doc.addPage();y=20;head()}
  if(i%2){doc.setFillColor(238,244,250);doc.rect(M-2,y-5,W-2*M+4,h,'F')}
  doc.setTextColor(19,32,46);doc.text(L[e.les],cols[0][0],y);doc.text(lines,cols[1][0],y);
  if(r.done){doc.text(String(r.pog),cols[2][0],y);doc.text(dur(r.end-r.start),cols[3][0],y);doc.text(clock(r.end),cols[4][0],y)}
  else{doc.setTextColor(184,50,31);doc.text(r.pog+' (nog niet juist)',cols[2][0],y);doc.setTextColor(19,32,46)}
  y+=h;
 });
 /* opgaven en oplossingen */
 if(en.length){
  y+=8;need(20);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.setTextColor(31,78,121);doc.text('Opgaven en mijn oplossingen',M,y);y+=4;
  en.forEach(({e,r})=>{
   y+=6;need(30);
   doc.setDrawColor(213,224,235);doc.setLineWidth(0.4);doc.line(M,y-4,W-M,y-4);y+=2;
   para(`${e.nr}  ${e.titel}`,{size:13,style:'bold'});y+=0.5;
   para(r.done?`${L[e.les]}  -  juist na ${r.pog} ${r.pog===1?'poging':'pogingen'}  -  tijd ${dur(r.end-r.start)}  -  klaar om ${clock(r.end)}`
              :`${L[e.les]}  -  nog niet juist na ${r.pog} ${r.pog===1?'poging':'pogingen'}  -  hieronder je laatste poging`,{size:9,color:r.done?[23,128,74]:[184,50,31]});
   y+=2;
   para('Opgave: '+(e.py?e.opdracht:e.intro),{size:10,style:'italic',color:[60,75,90]});y+=2;
   if(!r.sol){para('(Je oplossing werd niet bewaard voor deze oefening.)',{size:9,color:[81,98,115]});return}
   if(e.py){
    if(e.start){para('Gegeven code:',{size:9,style:'bold'});y+=1.5;code(e.start,false)}
    y+=1;para('Mijn code:',{size:9,style:'bold'});y+=1.5;code(r.sol.code||'',true);
    y+=1;para('Uitvoer in de shell:',{size:9,style:'bold'});y+=1.5;code(r.sol.out||'(geen uitvoer)',false);
   }else e.items.forEach((it,i)=>{
    need(14);
    para(`${i+1}.  ${it.q||''}`,{size:10,style:'bold'});
    if(it.code){y+=1.5;code(it.code,false)}
    const okI=r.done||!r.sol.ok||r.sol.ok[i];para('Mijn antwoord:  '+((r.sol.ans||[])[i]??'')+(r.done||!r.sol.ok?'':okI?'   (juist)':'   (nog niet juist)'),{size:10,color:okI?[47,106,160]:[184,50,31],x:5});y+=2.5;
   });
  });
 }
 const n=doc.getNumberOfPages();
 for(let p=1;p<=n;p++){doc.setPage(p);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(81,98,115);
  doc.text(P(`${nm}  -  Pogingen = aantal keer gecontroleerd tot alles juist was. Tijd = vanaf het openen van de oefening tot ze juist was.`),M,290);
  doc.text(`${p}/${n}`,W-M,290,{align:'right'})}
 return doc;
}
$('#pdfbtn').addEventListener('click',async()=>{
 const m=$('#pdfmsg');m.className='msg';
 if(!window.jspdf){m.className='msg bad';m.textContent='De PDF-maker is nog niet geladen. Controleer je internet en probeer opnieuw.';return}
 if(!naam.value.trim()){m.className='msg bad';m.textContent='Vul eerst bovenaan je naam in.';naam.focus();return}
 const doc=buildPdf();const fn=('Python oefeningen '+naam.value.trim()+' '+today()).replace(/[^\p{L}\p{N} _.-]/gu,'').replace(/\s+/g,'_')+'.pdf';
 try{doc.save(fn);m.className='msg ok';m.textContent='PDF gedownload.'}catch(e){m.className='msg bad';m.textContent='Downloaden lukte niet. Probeer een andere browser.'}
});
}

/* tabellen op gsm: kolomnamen bij elke cel */
{
const lab=()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}};
lab();
new MutationObserver(lab).observe(document,{childList:true,subtree:true});
}
