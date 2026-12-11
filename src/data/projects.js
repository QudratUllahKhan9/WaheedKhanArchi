// Khan Studio — real project portfolio (29 projects, 2021–2026)
// Source: official project portfolio chart. Project IDs kept verbatim.

const A = (i) => ['img/a1.jpg', 'img/a2.jpg', 'img/a3.jpg', 'img/a5.jpg', 'img/a6.jpg', 'img/n-margalla.jpg', 'img/n-hunza.jpg', 'img/dubai-1.jpg', 'img/dubai-3.jpg'][i % 9]
const I = (i) => ['img/i1.jpg', 'img/i2.jpg', 'img/i3.jpg', 'img/i4.jpg', 'img/i5.jpg', 'img/i6.jpg', 'img/n-saidpur.jpg', 'img/dubai-4.jpg', 'img/dubai-6.jpg'][i % 9]
const D = (i) => ['img/dubai-2.jpg', 'img/dubai-5.jpg', 'img/n-bluearea.jpg', 'img/n-nurpur.jpg'][i % 4]

function arc(n, i) {
  return {
    id: `kns-arc-${n[3].toLowerCase()}`,
    name: n[0], location: n[2].replace(/,.*$/, ''), country: n[2].includes('UAE') ? 'UAE' : n[2].includes('USA') ? 'USA' : n[2].includes('UK') ? 'UK' : 'PK',
    year: n[4], category: 'Architecture', image: A(i), ratio: 'landscape',
    type: 'Architecture', area: '—', role: 'Architecture', status: '—',
    summary: `${n[0]} — ${n[2]}, completed in the Khan Studio architecture department (${n[4]}). Project ID ${n[1]}.`,
    body: [`Project ${n[1]}: ${n[0]}, ${n[2]} (${n[4]}). Drawn and detailed by the Khan Studio architecture team.`]
  }
}
function int(n, i) {
  return {
    id: `kns-int-${n[3].toLowerCase()}`,
    name: n[0], location: n[2].replace(/,.*$/, ''), country: n[2].includes('UAE') ? 'UAE' : n[2].includes('USA') ? 'USA' : n[2].includes('UK') ? 'UK' : 'PK',
    year: n[4], category: 'Interior', image: I(i), ratio: 'landscape',
    type: 'Interior', area: '—', role: 'Interior Design', status: '—',
    summary: `${n[0]} — ${n[2]}, interior design by Khan Studio (${n[4]}). Project ID ${n[1]}.`,
    body: [`Project ${n[1]}: ${n[0]}, ${n[2]} (${n[4]}). Interior design by the Khan Studio interior team.`]
  }
}
function dig(n, i) {
  return {
    id: `kns-dig-${n[3].toLowerCase()}`,
    name: n[0], location: n[2].replace(/,.*$/, ''), country: n[2].includes('UAE') ? 'UAE' : n[2].includes('Saudi') ? 'SA' : 'PK',
    year: n[4], category: 'Digital', image: D(i), ratio: 'landscape',
    type: 'Digital / BIM', area: '—', role: 'BIM · Visualisation', status: '—',
    summary: `${n[0]} — ${n[2]}, BIM and digital delivery by Khan Studio (${n[4]}). Project ID ${n[1]}.`,
    body: [`Project ${n[1]}: ${n[0]}, ${n[2]} (${n[4]}). Modelled at construction tolerance by the digital team.`]
  }
}

const ARC = [
  ['WAV Villa', 'KNS-ARC-2023-01-WAV', 'Abu Dhabi, UAE', 'wav', '2023'],
  ['AZJ Villa', 'KNS-ARC-2023-02-AZJ', 'Abu Dhabi, UAE', 'azj', '2023'],
  ['ARF Villa', 'KNS-ARC-2024-01-ARF', 'Abu Dhabi, UAE', 'arf', '2024'],
  ['Mr. Asim Residence', 'KNS-ARC-2021-01-ASI', 'Islamabad, PK', 'asi', '2021'],
  ['Mr. Wali Residence', 'KNS-ARC-2021-02-WAL', 'Islamabad, PK', 'wal', '2021'],
  ['Mr. Mudassir Residence', 'KNS-ARC-2022-01-MUD', 'Islamabad, PK', 'mud', '2022'],
  ['Zahid Malik Residence', 'KNS-ARC-2022-02-ZMR', 'Islamabad, PK', 'zmr', '2022'],
  ['Mr. Saad Residence', 'KNS-ARC-2022-03-SAD', 'Islamabad, PK', 'sad', '2022'],
  ['Blackberry Terrace', 'KNS-ARC-2021-03-BBT', 'Florida, USA', 'bbt', '2021'],
  ['GHQ Shopping Centre', 'KNS-ARC-2023-03-GHQ', 'Rawalpindi, PK', 'ghq', '2023'],
  ['PAF Officer Club (Facade)', 'KNS-ARC-2023-02-PAF', 'Islamabad, PK', 'paf', '2023'],
  ['PAF Library', 'KNS-ARC-2023-04-PAL', 'Islamabad, PK', 'pal', '2023'],
  ['Ashfaq Residence', 'KNS-ARC-2022-05-ASH', 'DHA, Pakistan', 'ash', '2022'],
].map(arc)

const INT = [
  ['The Palm Residence', 'KNS-INT-2021-04-TPR', 'Dubai, UAE', 'tpr', '2021'],
  ['PAF Sports Complex', 'KNS-INT-2021-05-PSC', 'Islamabad, PK', 'psc', '2021'],
  ['Westfield Retail Lounge', 'KNS-INT-2022-06-WRL', 'London, UK', 'wrl', '2022'],
  ['Manhattan Executive Office', 'KNS-INT-2022-07-MEO', 'New York, USA', 'meo', '2022'],
  ['CBRC', 'KNS-INT-2022-08-CBR', 'Islamabad, PK', 'cbr', '2022'],
  ['Kensington Residence', 'KNS-INT-2023-05-KPR', 'London, UK', 'kpr', '2023'],
  ['Downtown Fitness Club', 'KNS-INT-2024-03-DFC', 'Dubai, UAE', 'dfc', '2024'],
  ['Beverly Hills Lobby', 'KNS-INT-2025-04-BHL', 'California, USA', 'bhl', '2025'],
  ['Marina Walk Retail Centre', 'KNS-INT-2025-05-MWR', 'Dubai, UAE', 'mwr', '2025'],
  ['Mayfair Penthouse', 'KNS-INT-2026-03-MPH', 'London, UK', 'mph', '2026'],
].map(int)

const DIG = [
  ['Guzel Tower', 'KNS-DIG-2026-01-GUZ', 'Dubai, UAE', 'guz', '2026'],
  ['Asta Tower', 'KNS-DIG-2026-02-A2H', 'Dubai, UAE', 'a2h', '2026'],
  ['5-Star Hotel', 'KNS-DIG-2025-01-HOT', 'Dubai, UAE', 'hot', '2025'],
  ['Villa Venice', 'KNS-DIG-2025-02-VVE', 'Dubai, UAE', 'vve', '2025'],
  ['Oil Company — Neolithic Façade', 'KNS-DIG-2025-03-NEO', 'Dubai, UAE', 'neo', '2025'],
  ['AMAALA Triple Bay', 'KNS-DIG-2024-02-AMA', 'Saudi Arabia', 'ama', '2024'],
].map(dig)

export const projects = [...ARC, ...INT, ...DIG]

export const categories = ['All', 'Architecture', 'Interior', 'Digital']
