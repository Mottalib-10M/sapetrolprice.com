import { definePage } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

// The official prices of 2 December 2026 (statement of 27 November), set against this page's last estimate.
const E = K.E, D = K.month('2026-12'), N = K.month('2026-11');
const H = E.HISTORY, dec = H.find((x) => x.date === D.effective)!, nov = H.find((x) => x.date === N.effective)!;
const p93Dec = K.p93At('2026-12-09'), p93Nov = K.p93At('2026-11-12');
const d005Dec = E.DAILIES.find((x) => x.date.startsWith('2026-12'))!.inForce.d005 as number;
const levyUp = { petrol: D.fuelLevy.petrol - N.fuelLevy.petrol, diesel: D.fuelLevy.diesel - N.fuelLevy.diesel };
const slateUp = D.slate - N.slate;
/** What the statement added besides the gap, the levy and the slate levy: margin reviews and pump rounding. */
const other = (p: 'p95' | 'd50') => (D.change[p] as number) + Math.round(D.recovery![p]) - (p === 'p95' ? levyUp.petrol : levyUp.diesel) - slateUp;
/** Last estimate shown on this page before the statement, from the CEF sheet of 26 November 2026 (relief assumed to end). */
const EST = { p95: -257, p95Price: 2767, d50: 87 };

export default definePage({
  id: 'petrol-price-december-2026', group: 'prices', order: 101, slug: 'petrol-price-december-2026',
  nav: 'December 2026 prices', card: 'The official petrol, diesel and paraffin prices from 2 December 2026, and why they came out lower than the estimate: the levy relief was extended.',
  title: 'Petrol Price December 2026: Estimate for 95, 93 and Diesel',
  description: 'Petrol price for December 2026 in South Africa: official 95, 93, diesel and paraffin prices from 2 December, against the estimate, with levy relief extended.',
  h1: 'Petrol price for December 2026: the estimate, fuel by fuel',
  intro: `The petrol price for December 2026 is official: since ${K.day(D.effective)}, petrol 95 costs ${K.rpl(dec.p95[0])} a litre in Gauteng and ${K.rpl(dec.p95[1])} at the coast, until ${K.day(E.IN_FORCE_UNTIL)}.`,
  resume: `The December 2026 fuel prices took effect on ${K.day(D.effective)}, set by the Central Energy Fund (CEF) statement released on ${K.day(D.released)}. Petrol 95 fell by ${K.rands(D.change.p95 as number)} a litre to ${K.rpl(dec.p95[0])} in Gauteng and ${K.rpl(dec.p95[1])} at the coast; petrol 93 costs ${K.rpl(p93Dec)} inland. Diesel 500 ppm fell by ${K.c(D.change.d50 as number)} to ${K.rpl(dec.d50[0])} wholesale in Gauteng, 50 ppm by ${K.c(D.change.d005 as number)} to ${K.rpl(d005Dec)}. Paraffin wholesale fell by ${K.c(D.change.ipw as number)}, and its shop maximum to ${K.rpl(D.smnrp)} a litre; LPG rose by ${K.c(D.change.lpg as number)} a kilogram. The estimate on this page had given ${K.rpl(EST.p95Price)} for 95 and a rise for diesel, because the fuel levy relief was due to end on 1 December. It did not end: the statement extends a smaller relief, ${K.c(D.fuelLevy.petrol)} a litre on petrol and ${K.c(D.fuelLevy.diesel)} on diesel instead of the full rates, until ${K.day(E.RELIEF_UNTIL)}. These prices hold until the change of ${K.day(E.NEXT_CHANGE)}.`,
  faqs: [
    { q: 'How much is petrol 95 in December 2026?', a: `${K.rpl(dec.p95[0])} a litre in Gauteng and ${K.rpl(dec.p95[1])} at the coast, from ${K.day(D.effective)} to ${K.day(E.IN_FORCE_UNTIL)}. That is ${K.c(D.change.p95 as number)} less than in November. Petrol 93 costs ${K.rpl(p93Dec)} in Gauteng. Pump prices are regulated, so every station in a zone charges the same; a 50-litre tank of 95 costs ${K.rand(K.tank(50, dec.p95[0]))} inland.` },
    { q: 'Why did diesel fall in December 2026 when a rise was expected?', a: `Because the fuel levy relief on diesel was not withdrawn. The estimate assumed the full ${K.c(E.LEVY_FULL.diesel)} levy would return, adding ${K.c(E.LEVY_FULL.diesel - N.fuelLevy.diesel)} a litre. The statement of ${K.day(D.released)} added back only ${K.c(levyUp.diesel)}, so the over-recovery of ${K.c(D.recovery!.d50)} on 500 ppm diesel outweighed it and the wholesale price fell by ${K.c(D.change.d50 as number)}.` },
    { q: 'How far was the December estimate from the official price?', a: `The last estimate here gave petrol 95 at ${K.rpl(EST.p95Price)} in Gauteng (${K.dc(EST.p95)}); the official price is ${K.rpl(dec.p95[0])} (${K.dc(D.change.p95 as number)}). The fuel cost gap was right: ${K.c(Math.round(D.recovery!.p95))} expected and found. The difference came from decisions announced only in the statement: the levy relief kept at ${K.c(E.RELIEF.petrol)}, a slate levy up ${K.c(slateUp)} and a margin review.` },
    { q: 'Until when does the December fuel levy relief run?', a: `Until ${K.day(E.RELIEF_UNTIL)}. The general fuel levy is ${K.c(D.fuelLevy.petrol)} a litre on petrol and ${K.c(D.fuelLevy.diesel)} on diesel for that period, against full rates of ${K.c(E.LEVY_FULL.petrol)} and ${K.c(E.LEVY_FULL.diesel)}. If it ends as announced, the January change adds ${K.c(E.RELIEF.petrol)} on petrol and ${K.c(E.RELIEF.diesel)} on diesel back into the price.` },
  ],
  body: (h) => `
<h2>Petrol price December 2026: the official prices</h2>
<p>The statement released on ${K.day(D.released)} set every regulated fuel price for ${K.day(D.effective)}. Petrol is a pump price that every station in a zone must charge; diesel and paraffin are wholesale prices, to which stations add their own margin; LPG is a maximum retail price per kilogram.</p>
${h.table(['Fuel', 'Gauteng, November', 'Gauteng, December', 'Coast, December', 'Change'], [
    ['Petrol 95', K.rpl(nov.p95[0]), K.rpl(dec.p95[0]), K.rpl(dec.p95[1]), K.dc(D.change.p95 as number)],
    ['Petrol 93', K.rpl(p93Nov), K.rpl(p93Dec), 'not listed', K.dc(D.change.p93 as number)],
    ['Diesel 500 ppm (wholesale)', K.rpl(nov.d50[0]), K.rpl(dec.d50[0]), K.rpl(dec.d50[1]), K.dc(D.change.d50 as number)],
    ['Diesel 50 ppm (wholesale)', K.rpl(d005Dec - (D.change.d005 as number)), K.rpl(d005Dec), 'not listed', K.dc(D.change.d005 as number)],
    ['Paraffin (wholesale)', K.rpl(nov.ipw[0]), K.rpl(dec.ipw[0]), K.rpl(dec.ipw[1]), K.dc(D.change.ipw as number)],
    ['LPG (maximum, per kg)', K.rpl(nov.lpg[0]), K.rpl(dec.lpg[0]), K.rpl(dec.lpg[1]), K.dc(D.change.lpg as number)],
  ], `Statement of ${K.day(D.released)} for the change of ${K.day(D.effective)}, Annexure 1; petrol 93 and 50 ppm diesel from the CEF daily sheets. The coast is zone 1A (Durban, Cape Town, Gqeberha).`, ['l', 'r', 'r', 'r', 'r'])}
<p>The single maximum national retail price of paraffin, the most a shop may charge, fell from ${K.rpl(D.smnrpPrev)} to ${K.rpl(D.smnrp)} a litre. LPG went the other way: its maximum rose by ${K.c(D.change.lpg as number)} a kilogram, about ${K.rand(K.tank(9, D.change.lpg as number))} on a 9 kg refill, partly because the Minister approved higher LPG margins from the same date.</p>
<h2>The estimate against the official figure</h2>
<p>Until the statement, this page carried an estimate built from the Central Energy Fund daily sheets. Its last version, on the sheet of 26 November, gave petrol 95 at ${K.rpl(EST.p95Price)} in Gauteng (${K.dc(EST.p95)}) and 500 ppm diesel up ${K.c(EST.d50)}, on the assumption, then official, that the levy relief would end on 1 December. The table splits the official change into its parts, as the statement does.</p>
${h.table(['Part of the change', 'Petrol 95', 'Diesel 500 ppm'], [
    ['Fuel cost gap of the window (over-recovery)', K.dc(-Math.round(D.recovery!.p95)), K.dc(-Math.round(D.recovery!.d50))],
    ['Fuel levy: relief reduced, not withdrawn', K.dc(levyUp.petrol), K.dc(levyUp.diesel)],
    ['Slate levy', K.dc(slateUp), K.dc(slateUp)],
    ['Margin review and rounding', K.dc(other('p95')), K.dc(other('d50'))],
    ['Official change', K.dc(D.change.p95 as number), K.dc(D.change.d50 as number)],
    ['This page’s last estimate', K.dc(EST.p95), K.dc(EST.d50)],
  ], `Cents a litre; minus lowers the price, plus raises it. Statement of ${K.day(D.released)}, paragraph 11.`, ['l', 'r', 'r'])}
<p>The gap measured over the window, ${K.c(D.recovery!.p95)} on petrol 95 from ${K.day(D.window![0])} to ${K.day(D.window![1])}, matched the estimate to the cent once rounded. The miss came from the levy. The Minister of Finance had announced the relief for 4 November to 1 December only; the statement instead extends it to ${K.day(E.RELIEF_UNTIL)} at ${K.c(E.RELIEF.petrol)} on petrol and ${K.c(E.RELIEF.diesel)} on diesel, so only ${K.c(levyUp.petrol)} and ${K.c(levyUp.diesel)} came back instead of ${K.c(E.LEVY_FULL.petrol - N.fuelLevy.petrol)} and ${K.c(E.LEVY_FULL.diesel - N.fuelLevy.diesel)}. That alone moved petrol ${K.c(E.LEVY_FULL.petrol - N.fuelLevy.petrol - levyUp.petrol)} and diesel ${K.c(E.LEVY_FULL.diesel - N.fuelLevy.diesel - levyUp.diesel)} lower than estimated. The slate levy rose from ${K.c(N.slate)} to ${K.c(D.slate)}, and the yearly margin review cut the petrol margins by 8.1c and raised the diesel and paraffin margins by 1.67c.</p>
${h.mini('tank', { t: 'Your tank at the December price', p: ['fuel', 'litres'], d: { litres: 50 } })}
<h2>After December</h2>
<p>The December prices hold until ${K.day(E.IN_FORCE_UNTIL)}. The window for the next change opened on ${K.day(E.LATEST.window[0])}, and the reduced levy is due to end with it. The ${h.a('petrol-price-january-2027', 'January 2027 estimate')} carries the CEF figures to date into the change of ${K.day(E.NEXT_CHANGE)}, the ${h.a('fuel-levy', 'fuel levy page')} follows the relief, and the ${h.a('petrol-price-history', 'price history')} sets December against every month since April 2024.</p>
`,
  tool: 'history',
  toolArg: { when: '2026-11-04' },
  related: ['petrol-price-january-2027', 'petrol-price-november-2026', 'fuel-levy', 'diesel-price'],
  sources: ['cef_dec', 'cef_2026', 'cef_monthly', 'dmpr_prices', 'treasury'],
});
