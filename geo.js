// Paesi con coordinate approssimative della capitale e nomi alternativi accettati.
// [nome, lat, lon, ...alias]
const COUNTRIES = [
  ['Afghanistan', 34.5, 69.2], ['Albania', 41.3, 19.8], ['Algeria', 36.8, 3.1], ['Andorra', 42.5, 1.5], ['Angola', -8.8, 13.2],
  ['Arabia Saudita', 24.7, 46.7], ['Argentina', -34.6, -58.4], ['Armenia', 40.2, 44.5], ['Australia', -35.3, 149.1], ['Austria', 48.2, 16.4],
  ['Azerbaigian', 40.4, 49.9], ['Bahamas', 25.1, -77.3], ['Bangladesh', 23.8, 90.4], ['Belgio', 50.8, 4.4], ['Benin', 6.5, 2.6],
  ['Bielorussia', 53.9, 27.6], ['Bolivia', -16.5, -68.1], ['Bosnia ed Erzegovina', 43.9, 18.4, 'bosnia'], ['Botswana', -24.6, 25.9], ['Brasile', -15.8, -47.9],
  ['Bulgaria', 42.7, 23.3], ['Burkina Faso', 12.4, -1.5], ['Burundi', -3.4, 29.4], ['Cambogia', 11.6, 104.9], ['Camerun', 3.9, 11.5],
  ['Canada', 45.4, -75.7], ['Capo Verde', 14.9, -23.5], ['Ciad', 12.1, 15.0], ['Cile', -33.4, -70.7], ['Cina', 39.9, 116.4],
  ['Cipro', 35.2, 33.4], ['Città del Vaticano', 41.9, 12.45, 'vaticano', 'santa sede'], ['Colombia', 4.7, -74.1], ['Comore', -11.7, 43.3], ['Repubblica del Congo', -4.3, 15.3, 'congo brazzaville', 'congo'],
  ['Repubblica Democratica del Congo', -4.4, 15.3, 'rd congo', 'rdc', 'congo kinshasa', 'zaire'], ['Corea del Nord', 39.0, 125.8], ['Corea del Sud', 37.6, 127.0, 'corea'], ["Costa d'Avorio", 6.8, -5.3, 'costa davorio'], ['Costa Rica', 9.9, -84.1],
  ['Croazia', 45.8, 16.0], ['Cuba', 23.1, -82.4], ['Danimarca', 55.7, 12.6], ['Ecuador', -0.2, -78.5], ['Egitto', 30.0, 31.2],
  ['El Salvador', 13.7, -89.2], ['Emirati Arabi Uniti', 24.5, 54.4, 'emirati'], ['Eritrea', 15.3, 38.9], ['Estonia', 59.4, 24.7], ['Etiopia', 9.0, 38.7],
  ['Filippine', 14.6, 121.0], ['Finlandia', 60.2, 24.9], ['Francia', 48.9, 2.35], ['Gabon', 0.4, 9.5], ['Georgia', 41.7, 44.8],
  ['Germania', 52.5, 13.4], ['Ghana', 5.6, -0.2], ['Giamaica', 18.0, -76.8], ['Giappone', 35.7, 139.7], ['Gibuti', 11.6, 43.1],
  ['Giordania', 31.9, 35.9], ['Grecia', 38.0, 23.7], ['Guatemala', 14.6, -90.5], ['Guinea', 9.5, -13.7], ['Guinea-Bissau', 11.9, -15.6, 'guinea bissau'],
  ['Guinea Equatoriale', 3.75, 8.8], ['Haiti', 18.5, -72.3], ['Honduras', 14.1, -87.2], ['India', 28.6, 77.2], ['Indonesia', -6.2, 106.8],
  ['Iran', 35.7, 51.4], ['Iraq', 33.3, 44.4], ['Irlanda', 53.3, -6.3], ['Islanda', 64.1, -21.9], ['Israele', 31.8, 35.2],
  ['Italia', 41.9, 12.5], ['Kazakistan', 51.2, 71.4], ['Kenya', -1.3, 36.8], ['Kiribati', 1.3, 173.0], ['Kosovo', 42.7, 21.2],
  ['Kuwait', 29.4, 48.0], ['Laos', 18.0, 102.6], ['Lettonia', 56.9, 24.1], ['Libano', 33.9, 35.5], ['Liberia', 6.3, -10.8],
  ['Libia', 32.9, 13.2], ['Liechtenstein', 47.1, 9.5], ['Lituania', 54.7, 25.3], ['Lussemburgo', 49.6, 6.1], ['Macedonia del Nord', 42.0, 21.4, 'macedonia'],
  ['Madagascar', -18.9, 47.5], ['Malaysia', 3.1, 101.7, 'malesia'], ['Maldive', 4.2, 73.5], ['Mali', 12.6, -8.0], ['Malta', 35.9, 14.5],
  ['Marocco', 34.0, -6.8], ['Messico', 19.4, -99.1], ['Moldavia', 47.0, 28.9], ['Monaco', 43.7, 7.4, 'principato di monaco'], ['Mongolia', 47.9, 106.9],
  ['Montenegro', 42.4, 19.3], ['Mozambico', -25.97, 32.6], ['Myanmar', 19.8, 96.1, 'birmania'], ['Namibia', -22.6, 17.1], ['Nepal', 27.7, 85.3],
  ['Nicaragua', 12.1, -86.3], ['Niger', 13.5, 2.1], ['Nigeria', 9.1, 7.5], ['Norvegia', 59.9, 10.75], ['Nuova Zelanda', -41.3, 174.8],
  ['Paesi Bassi', 52.4, 4.9, 'olanda'], ['Pakistan', 33.7, 73.1], ['Panama', 9.0, -79.5], ['Paraguay', -25.3, -57.6], ['Perù', -12.0, -77.0, 'peru'],
  ['Polonia', 52.2, 21.0], ['Portogallo', 38.7, -9.1], ['Qatar', 25.3, 51.5], ['Regno Unito', 51.5, -0.1, 'gran bretagna', 'inghilterra', 'uk'], ['Repubblica Ceca', 50.1, 14.4, 'cechia'],
  ['Repubblica Centrafricana', 4.4, 18.6], ['Repubblica Dominicana', 18.5, -69.9], ['Romania', 44.4, 26.1], ['Ruanda', -1.9, 30.1, 'rwanda'], ['Russia', 55.75, 37.6],
  ['San Marino', 43.9, 12.45], ['São Tomé e Príncipe', 0.3, 6.7, 'sao tome', 'sao tome e principe'], ['Senegal', 14.7, -17.4], ['Serbia', 44.8, 20.5], ['Seychelles', -4.6, 55.5],
  ['Sierra Leone', 8.5, -13.2], ['Singapore', 1.35, 103.8], ['Siria', 33.5, 36.3], ['Slovacchia', 48.1, 17.1], ['Slovenia', 46.05, 14.5],
  ['Somalia', 2.0, 45.3], ['Spagna', 40.4, -3.7], ['Sri Lanka', 6.9, 79.9], ['Stati Uniti', 38.9, -77.0, 'usa', 'america', "stati uniti d'america", 'stati uniti damerica'], ['Sudafrica', -25.7, 28.2],
  ['Sudan', 15.6, 32.5], ['Svezia', 59.3, 18.1], ['Svizzera', 46.9, 7.45], ['Tagikistan', 38.6, 68.8], ['Taiwan', 25.0, 121.5],
  ['Tanzania', -6.2, 35.7], ['Thailandia', 13.75, 100.5, 'tailandia'], ['Timor Est', -8.6, 125.6, 'timor leste'], ['Togo', 6.1, 1.2], ['Trinidad e Tobago', 10.7, -61.5],
  ['Tunisia', 36.8, 10.2], ['Turchia', 39.9, 32.9], ['Ucraina', 50.45, 30.5], ['Uganda', 0.3, 32.6], ['Ungheria', 47.5, 19.05],
  ['Uruguay', -34.9, -56.2], ['Uzbekistan', 41.3, 69.2], ['Vanuatu', -17.7, 168.3], ['Venezuela', 10.5, -66.9], ['Vietnam', 21.0, 105.85],
  ['Yemen', 15.4, 44.2], ['Zambia', -15.4, 28.3], ['Zimbabwe', -17.8, 31.05],
];

// Confronto tollerante: minuscole, senza accenti, apostrofi o trattini, senza articoli iniziali.
function key(s) {
  return norm(s).replace(/['’\-]/g, ' ').replace(/^(il|lo|la|i|gli|le|l|un|uno|una)\s+/, '').replace(/\s+/g, ' ').trim();
}
const COUNTRY_BY_KEY = {};
for (const c of COUNTRIES) for (const n of [c[0], ...c.slice(3)]) COUNTRY_BY_KEY[key(n)] = c;
const findCountry = s => COUNTRY_BY_KEY[key(s)] || null;

// Distanza in km tra due punti (formula dell'emisenoverso).
function distKm(a, b) {
  const r = Math.PI / 180, dLat = (b[1] - a[1]) * r, dLon = (b[2] - a[2]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dLon / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)));
}
console.assert(findCountry("L'Olanda")[0] === 'Paesi Bassi' && findCountry('perù')[0] === 'Perù', 'alias paesi');
console.assert(Math.abs(distKm(findCountry('Italia'), findCountry('Francia')) - 1105) < 30, 'distanza Roma-Parigi');

// Campo di testo con suggerimenti dei paesi.
function countryDatalist(id) {
  const dl = document.createElement('datalist'); dl.id = id;
  dl.innerHTML = COUNTRIES.map(c => `<option value="${c[0]}">`).join('');
  document.body.appendChild(dl);
}
