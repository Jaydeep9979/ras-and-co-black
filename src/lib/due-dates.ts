/** Monthly tax due dates. Used at build time and again in the browser, so "today" is always right. */

export type DueItem = { day: number; name: string; note: string; status: string; next: boolean };
export type MonthView = { title: string; days: number; today: number | null; items: DueItem[] };

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const ADVANCE_TAX: Record<number, string> = { 2: "100%", 5: "15%", 8: "45%", 11: "75%" };

/** Calendar date in India, whatever the visitor's own time zone. */
export function indiaToday(now = new Date()) {
  const ist = new Date(now.getTime() + 330 * 60_000);
  return { y: ist.getUTCFullYear(), m: ist.getUTCMonth(), d: ist.getUTCDate() };
}

/** Always four items, so the layout never shifts when the browser refreshes it. */
function itemsFor(m: number) {
  // TDS for March is due on 30 April instead of 7 April.
  const tds = { day: m === 3 ? 30 : 7, name: "TDS", note: "Deposit tax deducted last month" };
  const list = [
    tds,
    { day: 11, name: "GSTR-1", note: "Monthly GST sales return" },
    ADVANCE_TAX[m]
      ? { day: 15, name: "Advance tax, PF & ESI", note: `Advance tax up to ${ADVANCE_TAX[m]} for the year` }
      : { day: 15, name: "PF & ESI", note: "Monthly employer contributions" },
    { day: 20, name: "GSTR-3B", note: "Monthly GST summary and payment" },
  ];
  return list.sort((a, b) => a.day - b.day);
}

export function monthView(now = new Date()): MonthView {
  let { y, m, d } = indiaToday(now);
  let today: number | null = d;
  let offset = 0;
  const last = Math.max(...itemsFor(m).map((i) => i.day));
  if (d > last) {
    // Everything this month is done, so show the next one.
    offset = new Date(Date.UTC(y, m + 1, 0)).getUTCDate() - d;
    today = null;
    d = 0;
    m += 1;
    if (m === 12) { m = 0; y += 1; }
  }
  let found = false;
  const items = itemsFor(m).map((item) => {
    const left = item.day - d + offset;
    const next = left >= 0 && !found;
    if (next) found = true;
    const status = left < 0 ? "Date passed" : left === 0 ? "Due today" : left === 1 ? "Due tomorrow" : `In ${left} days`;
    return { ...item, status, next };
  });
  return { title: `${MONTHS[m]} ${y}`, days: new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), today, items };
}

export const yearly = [
  {
    heading: "GST",
    rows: [
      ["GSTR-1, monthly", "11th of the next month", "Sales return for monthly filers"],
      ["GSTR-1, quarterly", "13th after the quarter ends", "Sales return under the QRMP scheme"],
      ["GSTR-3B, monthly", "20th of the next month", "Summary return and tax payment"],
      ["GSTR-3B, quarterly", "22nd after the quarter ends", "QRMP filers in Gujarat"],
      ["CMP-08", "18th after the quarter ends", "Payment for composition dealers"],
      ["GSTR-9", "31 December", "Annual return for the previous financial year"],
    ],
  },
  {
    heading: "Income tax",
    rows: [
      ["Advance tax", "15 June", "At least 15% of the year's tax"],
      ["Advance tax", "15 September", "At least 45%"],
      ["Advance tax", "15 December", "At least 75%"],
      ["Advance tax", "15 March", "100%"],
      ["Return, ITR-1 and ITR-2", "31 July", "Mostly salaried people and investors"],
      ["Return, no audit needed", "31 August", "ITR-3 and ITR-4 filers"],
      ["Return, audit cases", "31 October", "Businesses that need a tax audit, and companies"],
    ],
  },
  {
    heading: "TDS, PF & ESI",
    rows: [
      ["TDS deposit", "7th of the next month", "For March, 30 April"],
      ["TDS return, April to June", "31 July", "First quarter"],
      ["TDS return, July to September", "31 October", "Second quarter"],
      ["TDS return, October to December", "31 January", "Third quarter"],
      ["TDS return, January to March", "31 May", "Fourth quarter"],
      ["PF and ESI", "15th of the next month", "For employers"],
    ],
  },
] as const;

/* ---------- The year ahead, for the dial and the date strip on the home page ---------- */

export type YearEvent = { row: number; day: number; name: string; note: string; date: string; status: string; big: boolean; left: number };
export type YearMonth = { name: string; days: number; y: number; m: number };
export type YearView = { months: YearMonth[]; today: number; events: YearEvent[] };

/** Dates that fall in particular months. Month 0 is January. */
const SPECIAL: { months: number[]; day: number; name: string; note: string; big?: boolean }[] = [
  { months: [0, 3, 6, 9], day: 18, name: "CMP-08", note: "Quarterly payment for composition dealers" },
  { months: [0, 6, 9], day: 31, name: "TDS return", note: "Quarterly return of tax deducted" },
  { months: [4], day: 31, name: "TDS return", note: "Return for January to March" },
  { months: [6], day: 31, name: "Income tax return", note: "ITR-1 and ITR-2", big: true },
  { months: [7], day: 31, name: "Income tax return", note: "ITR-3 and ITR-4, where no audit is needed", big: true },
  { months: [9], day: 31, name: "Income tax return", note: "Audit cases and companies", big: true },
  { months: [11], day: 31, name: "GSTR-9", note: "Annual GST return", big: true },
];

/** Twelve months from the current one, with every date still to come. */
export function yearView(now = new Date()): YearView {
  const { y, m, d } = indiaToday(now);
  const start = Date.UTC(y, m, d);
  const months: YearView["months"] = [];
  const events: YearEvent[] = [];
  for (let row = 0; row < 12; row++) {
    const mm = (m + row) % 12;
    const yy = y + Math.floor((m + row) / 12);
    months.push({ y: yy, m: mm, name: MONTHS[mm], days: new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate() });
    const byDay = new Map<number, { name: string[]; note: string[]; big: boolean }>();
    const add = (day: number, name: string, note: string, big = false) => {
      const e = byDay.get(day) ?? { name: [], note: [], big: false };
      if (!e.name.includes(name)) e.name.push(name);
      e.note.push(note);
      e.big ||= big;
      byDay.set(day, e);
    };
    for (const s of SPECIAL) if (s.months.includes(mm) && s.big) add(s.day, s.name, s.note, true);
    for (const i of itemsFor(mm)) add(i.day, i.name, i.note, i.name.startsWith("Advance"));
    for (const s of SPECIAL) if (s.months.includes(mm) && !s.big) add(s.day, s.name, s.note);
    for (const [day, e] of [...byDay].sort((a, b) => a[0] - b[0])) {
      const left = Math.round((Date.UTC(yy, mm, day) - start) / 864e5);
      if (left < 0) continue;
      events.push({
        row, day, left, big: e.big, name: e.name.join(" & "), note: e.note[0],
        date: `${day} ${MONTHS[mm]} ${yy}`,
        status: left === 0 ? "Due today" : left === 1 ? "Due tomorrow" : `In ${left} days`,
      });
    }
  }
  return { months, today: d, events };
}

/** India's financial year runs from April to March. */
export function financialYear(now = new Date()) {
  const { y, m } = indiaToday(now);
  const from = m < 3 ? y - 1 : y;
  return `${from}\u2013${String(from + 1).slice(2)}`;
}

/** One tick per day for a year, clockwise from today at the top. Due dates get longer ticks. */
export function dialPaths(events: YearEvent[]) {
  const due = new Set(events.map((e) => e.left));
  const out = { days: "", due: "" };
  for (let i = 0; i < 365; i++) {
    const a = (i / 365) * Math.PI * 2, lit = due.has(i);
    const at = (r: number) => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`;
    out[lit ? "due" : "days"] += `M${at(lit ? 226 : 239)}L${at(248)}`;
  }
  return out;
}
