import { definePage } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const E = K.E, L = E.LATEST, D = K.F.d50, D5 = K.F.d005, S = K.S.d50;
const keep = E.forecast({ product: 'd50', reliefEnds: false });
const UNTIL = K.day(E.RELIEF_UNTIL), NM = K.mon(E.NEXT_CHANGE), DEC = E.LAST_MONTH;
const H = E.HISTORY, last = H[H.length - 1];
const peak = H.reduce((a, b) => (b.d50[0] > a.d50[0] ? b : a));

export default definePage({
  id: 'diesel-price', group: 'fuels', order: 203, slug: 'diesel-price',
  nav: 'Diesel', card: 'Diesel 500 ppm and 50 ppm wholesale prices since 2 December, the estimate for 6 January 2027 and what it means for a bakkie.',
  title: 'Diesel Price 2026: December Estimate for 50 and 500 ppm',
  description: 'Diesel price in South Africa for December 2026: 500 ppm and 50 ppm wholesale prices, the January estimate from CEF data, and the cost of a bakkie tank.',
  h1: 'Diesel price in South Africa: why it should rise in December',
  intro: `Diesel 500 ppm fell by ${K.c(DEC.change.d50 as number)} to ${K.rpl(D.now)} wholesale in Gauteng on ${K.day(DEC.effective)}, and the estimate for ${K.day(E.NEXT_CHANGE)} is a further ${K.dc(D.change)}. Your pump price is higher than this wholesale figure, but it moves by the same amount.`,
  resume: `Diesel in South Africa has a regulated wholesale price, not a pump price: stations buy at the price set by the Department and add their own margin. Since ${K.day(E.LAST_MONTH.effective)}, 500 ppm diesel (0.05% sulphur) costs ${K.rpl(D.now)} a litre wholesale in Gauteng and ${K.rpl(D.nowCoast)} at the coast; the cleaner 50 ppm grade (0.005%) costs ${K.rpl(D5.now)} in Gauteng. The December price was expected to rise, because the fuel levy relief on diesel was due to end on 1 December; the statement of ${K.day(DEC.released)} kept a smaller relief instead, ${K.c(E.RELIEF.diesel)} a litre until ${UNTIL}, and diesel fell. The Central Energy Fund sheet of ${K.day(L.date)} shows ${K.rec(L.average.d50)} so far on 500 ppm for ${NM}: the gap ${K.recEff(D.roundedRecovery)} at the close, and the ${K.c(E.RELIEF.diesel)} of levy due back ${K.eff(E.RELIEF.diesel, 'it')}. Net estimate: ${K.dc(D.change)} on 500 ppm to ${K.rpl(D.next)}, ${K.dc(D5.change)} on 50 ppm to ${K.rpl(D5.next)}. An 80-litre bakkie tank would cost about ${K.rand(Math.abs(K.tank(80, D.change)))} ${D.change < 0 ? 'less' : 'more'} at the same station margin.`,
  faqs: [
    { q: 'Why did diesel fall in December instead of rising?', a: `Because the fuel levy relief was extended. The estimate counted the full ${K.c(E.LEVY_FULL.diesel - K.month('2026-11').fuelLevy.diesel)} of levy coming back on diesel; the statement of ${K.day(DEC.released)} added back ${K.c(DEC.fuelLevy.diesel - K.month('2026-11').fuelLevy.diesel)} only and kept ${K.c(E.RELIEF.diesel)} of relief until ${UNTIL}. Against an over-recovery of ${K.c(DEC.recovery!.d50)} on 500 ppm, that left a cut of ${K.c(DEC.change.d50 as number)} a litre wholesale.` },
    { q: 'What is the difference between 50 ppm and 500 ppm diesel?', a: `The sulphur content: 50 parts per million (0.005%) against 500 (0.05%). The cleaner grade is required by most modern diesel engines with particulate filters and costs ${K.c(D5.now - D.now)} a litre more wholesale this month. Its landed cost moves a little differently, which is why the two estimates for ${NM} are not identical.` },
    { q: 'Why does the diesel price differ from station to station?', a: 'Because only the wholesale price is regulated. Each station adds a margin for storage, staff, card fees and profit, and the margin is not capped. Stations on highways and in remote towns can charge more. The monthly change in the wholesale price usually passes to the pump in full, so the estimate on this page applies to your station too.' },
    { q: 'How much would diesel fall if the levy relief were extended again?', a: `On the figures to ${K.day(L.window[1])}, 500 ppm diesel would then ${K.moveWords(keep.change).replace(' a litre', '')} to ${K.rpl(keep.next)} wholesale in Gauteng, instead of ${K.dc(D.change)} with the relief ending. Any extension is announced with the statement; the CEF statement of ${K.day(DEC.released)} gives ${UNTIL} as the end date.` },
  ],
  body: (h) => `
<h2>Diesel price: wholesale today and the ${NM} estimate</h2>
${h.table(['Grade', 'Gauteng now', 'Coast now', 'Fuel cost gap', 'Tax cut ends', 'Change', `Gauteng from ${K.day(E.NEXT_CHANGE)}`], [
    ['Diesel 500 ppm (0.05%)', K.rpl(D.now), K.rpl(D.nowCoast), K.dc(-D.roundedRecovery), K.dc(D.levyEffect), K.dc(D.change), K.rpl(D.next)],
    ['Diesel 50 ppm (0.005%)', K.rpl(D5.now), K.rpl(D5.nowCoast), K.dc(-D5.roundedRecovery), K.dc(D5.levyEffect), K.dc(D5.change), K.rpl(D5.next)],
  ], `Wholesale prices in rand a litre; effects in cents a litre, minus lowers the price, plus raises it, and the two add up to the change. CEF sheet of ${K.day(L.date)}; the coastal 50 ppm price applies the 500 ppm zone gap.`, ['l', 'r', 'r', 'r', 'r', 'r', 'r'])}
<p>The wholesale price is what the Department regulates. What you pay at the pump adds the station’s margin, so the figures above are lower than any pump price you will see. The change, on the other hand, is the same: if the wholesale price moves by ${K.dc(D.change)}, the pump price moves by about that much as well.</p>
<h2>What a litre of diesel is made of</h2>
<p>Of the ${K.rpl(S.total)} wholesale price of 500 ppm in Gauteng, ${K.rpl(S.bfp)} is the landed cost of the fuel, a larger share than on petrol because diesel is dearer on world markets this year. The rest is the general fuel levy at ${K.c(S.fuelLevy)} during the relief to ${UNTIL}, the Road Accident Fund levy at ${K.c(S.raf)}, the slate levy at ${K.c(S.slate)}, the wholesale margin at ${K.c(S.wholesale)} and storage, distribution and transport to Gauteng at ${K.c(S.storage + S.zone)}. There is no retail margin in the regulated price, which is why the station’s own margin comes on top.</p>
<p>Farmers, miners, fishing fleets and some transport operators can claim back part of the fuel levy and the Road Accident Fund levy on diesel through the South African Revenue Service diesel refund scheme, under conditions set in the customs and excise rules. The refund does not change the price at the pump.</p>
${h.mini('gap', { t: 'Diesel or petrol car for your distance', p: ['km', 'ld'] })}
<h2>Diesel since 2024</h2>
<p>500 ppm diesel cost ${K.rpl(H[0].d50[0])} wholesale in Gauteng in April 2024 and peaked at ${K.rpl(peak.d50[0])} on ${K.day(peak.date)}, after a jump in international diesel prices produced an under-recovery of ${K.c(-E.MONTHS[3].recovery!.d50)} a litre for the April change. Diesel reacts more than petrol to shocks in the world market, because more of its price is the landed cost. The ${h.a('diesel-vs-petrol-price', 'diesel against petrol page')} compares running costs, and the ${h.a('petrol-price-history', 'history')} gives every change.</p>
`,
  tool: 'forecast',
  toolArg: { fuel: 'd50' },
  related: ['diesel-vs-petrol-price', 'petrol-price-january-2027', 'petrol-price-december-2026', 'fuel-levy'],
  sources: ['cef_daily', 'cef_dec', 'cef_monthly', 'cef_2026', 'dmpr_prices', 'treasury'],
});
