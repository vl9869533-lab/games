// Parole comuni italiane senza accenti, da 3 a 8 lettere; condivise da Word Hunt e Multi Word.
const WORDS = `ape ago ala ara bar blu bue dio due eco era gas gru ira lui mai mar mio oca ode oro ora qui sei sud suo tre tuo uno uva via zoo sci tic lei noi voi tra tre ago ali ami
alba anno arte baci bici buio cane capo casa cena cibo dado dito dono erba faro fata fico filo foca gola gufo lago lana lupo luna mano mare mela mese mito moto muro naso neve nido nome nodo nube oasi olio onda orso pace pane pera pino polo ramo rana rete riso rosa sale seme sole tela topo tubo uovo vaso vela vino voce zero zona auto alce asso bevo cuoco dama elmo fame gelo idea isba lume mago noce orto pila pozzo ruga sera tana toro urlo viso zaino
acqua aereo amico banca barca bocca borsa bosco campo carta cielo colle corpo cuoco cuore dente donna fiore fiume forno fuoco gatto gioco gonna grano isola latte letto libro luogo madre mondo monte notte ombra padre palla parco perla piano pesce piede polpo ponte porta prato punto regno sasso scala sedia sogno spada tazza terra tetto torre treno vento verde vespa zaino zucca tigre piuma penna burro festa giallo lampo mente nervo opera paese radio santo tempo unico vetro
albero anello angolo ananas banana barile camino canale carota cavolo chiave chiodo cicala cometa cucina destra diario divano estate farina fiocco frutta gelato giallo giorno gomito lavoro limone lingua maglia matita medico minuto natura nuvola occhio pagina panino patata pecora pianta quadro rabbia radice regalo sabbia scarpa scuola sedano stella strada tavolo tempio sapone musica ciuffo dipinto eroina foglia grotta inizio marito nonno orario pigro
bambino bottone candela cavallo formica fragola inverno palazzo pigiama ragazzo uccello vacanza valigia vestito viaggio armadio balcone cammino cantina cipolla delfino dottore foresta lampada lavagna mattino pianeta pittore ricordo sorriso tappeto violino vulcano autunno zanzara mattone castello giocare
biscotto cappello cassetto chitarra ciliegia coltello farfalla finestra gabbiano giardino montagna ombrello orecchio pennello pomodoro rossetto sentiero serpente specchio telefono tempesta terrazza tramonto zucchero aquilone cervello coniglio elefante fantasma lenzuolo macchina panchina quaderno ruscello spiaggia stazione`.split(/\s+/).filter((w, i, a) => a.indexOf(w) === i && /^[a-z]{3,8}$/.test(w));

// Punteggio a due passate: prima le esatte, poi le presenti contando le lettere rimaste.
function score(guess, answer) {
  const res = Array(answer.length).fill('no'), left = {};
  for (let i = 0; i < answer.length; i++)
    if (guess[i] === answer[i]) res[i] = 'ok'; else left[answer[i]] = (left[answer[i]] || 0) + 1;
  for (let i = 0; i < answer.length; i++)
    if (res[i] !== 'ok' && left[guess[i]]) { res[i] = 'near'; left[guess[i]]--; }
  return res;
}
console.assert(score('sasso','rosso').join() === 'no,no,ok,ok,ok', 'score doppie');
console.assert(score('lalla','palla').join() === 'no,ok,ok,ok,ok', 'score esatte prima');
console.assert(score('rosa','sole').join() === 'no,ok,near,no', 'score presenti');
