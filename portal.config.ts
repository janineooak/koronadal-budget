/**
 * This portal's configuration: the only file a fork needs to edit.
 * What each field means: src/config.ts. Check it against the live API with
 * `npm run check`.
 *
 * Koronadal Budget Tracker: a BetterKoronadal.org community project. It is
 * unofficial and is not a City Government of Koronadal website.
 *
 * Scope: every DPWH line under the South Cotabato 2nd District Engineering
 * Office, and every line in the four programs whose title names Koronadal,
 * kept to Region XII. District card: South Cotabato 2nd district only.
 * Koronadal is in that district under RA 11804 (2022), Sec. 1(b), checked
 * 25 December 2026 (source in scope.notes, also on the About page).
 */
import { defineConfig } from './src/config';

export default defineConfig({
  id: 'koronadal-city',
  kind: 'city',
  name: 'City of Koronadal',
  shortName: 'Koronadal',
  siteName: 'Koronadal Budget Tracker',
  tagline: 'A BetterKoronadal.org community project',
  notice: 'Unofficial. Not a City Government of Koronadal website.',
  operator: { name: 'BetterKoronadal.org', url: 'https://betterkoronadal.org' },
  scope: {
    // Every DPWH line listed under this office. It also serves Banga, Tantangan
    // and the 3rd district's towns, so some of its lines are outside the city.
    offices: ['South Cotabato 2nd District Engineering Office'],
    places: [{ label: 'Koronadal', region: 'XII' }],
    districts: ['leg:south-cotabato:2nd'],
    notes: [
      {
        text: 'The City of Koronadal is in the 2nd legislative district of South Cotabato, with the municipalities of Banga and Tantangan, from the 2025 elections.',
        source: {
          label: 'Republic Act No. 11804 (2022), Section 1(b)',
          url: 'https://lawphil.net/statutes/repacts/ra2022/ra_11804_2022.html',
        },
        checked: '25 December 2026',
      },
    ],
    exclude: [
      // Removed by hand: only lines whose own title places them outside Koronadal
      // City. Lines that name Koronadal with no place, or several places, stay in.
      // Columbio - Lutayan - Koronadal Road, Sta.13+369 - Sta.13+663, Sultan Kudarat
      { key: "dpwh:house-reading:2428", reason: "The title places this stretch of road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road, Sta.20+310 - Sta.29+869, Sultan Kudarat
      { key: "dpwh:house-reading:2429", reason: "The title places this stretch of road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road, Sta.12+501 - Sta.12+687, Sultan Kudarat
      { key: "dpwh:house-reading:2427", reason: "The title places this stretch of road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Improvement of Koronadal-Lutayan-Columbio-Matanao Road, Sta. 0+000 - Sta. 4+000, Columbio, Sultan Kudarat
      { key: "dpwh:house-reading:10040", reason: "The title places this stretch of road in Sultan Kudarat (Columbio), not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road, Sta. 13 + 242 - Sta. 13 + 352, Columbio, Sultan Kudarat
      { key: "dpwh:house-reading:2436", reason: "The title places this stretch of road in Sultan Kudarat (Columbio), not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road (Flaring of Intersections), Sta. 1+849, Sta. 2+745, Sta. 4+546, Sta. 23+658, Sta. 23+987, Sta. 24+799, Sta. 25+606, Sta. 26+605, Sultan Kudarat
      { key: "dpwh:house-reading:2434", reason: "The title places this stretch of road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road, Sta. 10 + 085 - Sta. 10 + 135, Lutayan, Sultan Kudarat
      { key: "dpwh:house-reading:2435", reason: "The title places this stretch of road in Sultan Kudarat (Lutayan), not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road, Sta. 4 + 970 - Sta. 7 + 370, Sta.10 + 135 - Sta.10 + 200,  Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road sta 4  970  sta 7  370 sta10  135  sta10  200 sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Koronadal - Lutayan - Columbio - Matanao Road, Sta.8 + 800 - Sta. 8 + 958.34, Sultan Kudarat
      { key: "gaa:18-001|koronadal  lutayan  columbio  matanao road sta8  800  sta 8  95834 sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Construction of Road, Sta. 0+000 - Sta. 1+000, Purok 7, Brgy. Koronadal Proper, Polomolok, South Cotabato
      { key: "gaa:18-001|construction of road sta 0000  sta 1000 purok 7 brgy koronadal proper polomolok south cotabato", reason: "The title places this in Barangay Koronadal Proper, Polomolok, South Cotabato: a namesake, not Koronadal City." },
      // Construction of Water System, Purok 6A Brgy. Koronadal Proper,  Polomolok, South Cotabato
      { key: "gaa:18-001|construction of water system purok 6a brgy koronadal proper polomolok south cotabato", reason: "The title places this in Barangay Koronadal Proper, Polomolok, South Cotabato: a namesake, not Koronadal City." },
      // Columbio - Lutayan - Koronadal Road Package G, Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road package g sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road Package I, Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road package i sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road Package D, Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road package d sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road, Package E, Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road package e sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road, Package F, Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road package f sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Construction of Road, Purok 4, Barangay Koronadal Proper, Municipality of Polomolok, South Cotabato
      { key: "gaa:18-001|construction of road purok 4 barangay koronadal proper municipality of polomolok south cotabato", reason: "The title places this in Barangay Koronadal Proper, Polomolok, South Cotabato: a namesake, not Koronadal City." },
      // Columbio - Lutayan - Koronadal Road Package C, Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road package c sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road Package A, Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road package a sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Columbio - Lutayan - Koronadal Road, Package B, Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road package b sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Road Concreting at barangay Koronadal Proper, Polomolok, South Cotabato
      { key: "gaa:18-001|road concreting at barangay koronadal proper polomolok south cotabato", reason: "The title places this in Barangay Koronadal Proper, Polomolok, South Cotabato: a namesake, not Koronadal City." },
      // Columbio - Lutayan - Koronadal Road, Sultan Kudarat
      { key: "gaa:18-001|columbio  lutayan  koronadal road sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Koronadal-Lutayan-Columbio (Lamalis-Datalfitak) Matanao Road, Sultan Kudarat
      { key: "gaa:18-001|koronadallutayancolumbio lamalisdatalfitak matanao road sultan kudarat", reason: "The title places this road in Sultan Kudarat, not in Koronadal City; Koronadal is only the road's name." },
      // Road Concreting, Koronadal Proper, Polomolok, South Cotabato
      { key: "gaa:18-001|road concreting koronadal proper polomolok south cotabato", reason: "The title places this in Barangay Koronadal Proper, Polomolok, South Cotabato: a namesake, not Koronadal City." },
    ],
  },
  reporting: { enabled: false },
});
