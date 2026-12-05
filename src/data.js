// All numbers here are fake sample data for the demo.

export const student = {
  name: 'Alex',
  year: 'Freshman',
  school: 'UC Berkeley',
  monthlyBudget: 1500,
}

export const today = { month: 'October', day: 18, daysInMonth: 31 }

export const categories = [
  { id: 'rent', name: 'Rent', color: '#003262', emoji: '🏠', budget: 750, spent: 750 },
  { id: 'groceries', name: 'Groceries', color: '#3B7EA1', emoji: '🛒', budget: 200, spent: 150 },
  { id: 'dining', name: 'Dining Out', color: '#FDB515', emoji: '🍜', budget: 200, spent: 170 },
  { id: 'transport', name: 'Transport', color: '#00A598', emoji: '🚲', budget: 60, spent: 38 },
  { id: 'subs', name: 'Subscriptions', color: '#8E6CCB', emoji: '📺', budget: 40, spent: 42 },
  { id: 'fun', name: 'Fun', color: '#EE1F60', emoji: '🎉', budget: 250, spent: 95 },
]

export const totalSpent = categories.reduce((s, c) => s + c.spent, 0)
export const moneyLeft = student.monthlyBudget - totalSpent

export const recentTransactions = [
  { id: 1, name: 'Boba on Telegraph', cat: 'dining', amount: 7.25, when: 'Today' },
  { id: 2, name: 'Grocery run', cat: 'groceries', amount: 46.1, when: 'Today' },
  { id: 3, name: 'BART to SF', cat: 'transport', amount: 8.4, when: 'Yesterday' },
  { id: 4, name: 'Late-night pizza', cat: 'dining', amount: 18.5, when: 'Yesterday' },
  { id: 5, name: 'Music streaming', cat: 'subs', amount: 5.99, when: 'Oct 15' },
]

// ---------- Campus benchmark ----------
// Alex's last full month (September) vs. typical Berkeley student.
export const alexLastMonth = {
  rent: 750,
  groceries: 210,
  dining: 420,
  transport: 55,
  subs: 42,
  fun: 180,
}

export const peerGroups = {
  all: {
    label: 'All Berkeley students',
    sample: '1,240',
    avg: { rent: 1050, groceries: 250, dining: 300, transport: 45, subs: 35, fun: 160 },
    diningPercentile: 78,
  },
  freshmen: {
    label: 'Berkeley freshmen',
    sample: '412',
    avg: { rent: 980, groceries: 190, dining: 330, transport: 35, subs: 32, fun: 175 },
    diningPercentile: 71,
  },
}

export function statusFor(pct) {
  if (pct <= 5) return { level: 'green', label: pct < -5 ? 'Below avg' : 'On par' }
  if (pct <= 25) return { level: 'yellow', label: 'A bit high' }
  return { level: 'red', label: 'Well above' }
}

// ---------- Alerts ----------
export const foodBudget = {
  budget: categories.find((c) => c.id === 'groceries').budget + categories.find((c) => c.id === 'dining').budget,
  spent: categories.find((c) => c.id === 'groceries').spent + categories.find((c) => c.id === 'dining').spent,
}

// ---------- Semester planner ----------
const YEAR = 2026
const START = new Date(YEAR, 7, 15) // Aug 15
const END = new Date(YEAR, 11, 20) // Dec 20
export const TODAY = new Date(YEAR, 9, 18) // Oct 18
export const FINALS = new Date(YEAR, 11, 14) // Dec 14

export const plannerBase = {
  startBalance: 650,
  aid: { date: new Date(YEAR, 7, 21), amount: 3100, label: 'Financial aid refund' },
  paycheck: 360, // campus job, 1st & 15th from Sep
  rent: 750, // due the 1st, Sep–Dec
  dailySpend: 25, // everything except rent
  oneTime: [
    { date: new Date(YEAR, 7, 18), amount: 280, label: 'Move-in & dorm stuff' },
    { date: new Date(YEAR, 7, 24), amount: 340, label: 'Textbooks' },
  ],
}

export const fixes = [
  { id: 'dining', label: 'Cut dining out to the Berkeley average', detail: 'saves ~$120/mo', daily: 4 },
  { id: 'subs', label: 'Cancel 2 unused subscriptions', detail: 'saves ~$20/mo', daily: 0.66 },
  { id: 'hours', label: 'Add 4 hrs/week at your campus job', detail: '+$80 per paycheck', perPaycheck: 80 },
]

const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

export function simulateSemester(activeFixes = {}) {
  const p = plannerBase
  const points = []
  const events = []
  let balance = p.startBalance
  let runOut = null
  const savingsPerDay = fixes.filter((f) => activeFixes[f.id] && f.daily).reduce((s, f) => s + f.daily, 0)
  const extraPay = fixes.filter((f) => activeFixes[f.id] && f.perPaycheck).reduce((s, f) => s + f.perPaycheck, 0)

  for (let d = new Date(START); d <= END; d.setDate(d.getDate() + 1)) {
    const date = new Date(d)
    const future = date > TODAY
    if (sameDay(date, p.aid.date)) {
      balance += p.aid.amount
      events.push({ date, type: 'aid', amount: p.aid.amount, label: p.aid.label })
    }
    if (date.getMonth() >= 8 && (date.getDate() === 1 || date.getDate() === 15)) {
      const amt = p.paycheck + (future ? extraPay : 0)
      balance += amt
      events.push({ date, type: 'pay', amount: amt, label: 'Paycheck' })
    }
    if (date.getMonth() >= 8 && date.getDate() === 1) {
      balance -= p.rent
      events.push({ date, type: 'rent', amount: -p.rent, label: 'Rent' })
    }
    for (const o of p.oneTime) if (sameDay(date, o.date)) balance -= o.amount
    balance -= p.dailySpend - (future ? savingsPerDay : 0)
    if (balance < 0 && !runOut) runOut = date
    points.push({ date, balance, future })
  }
  return { points, events, runOut, endBalance: balance }
}

export const keyDates = [
  { date: 'Aug 21', label: 'Fall financial aid refund', amount: '+$3,100', type: 'aid' },
  { date: '1st & 15th', label: 'Campus job paycheck', amount: '+$360', type: 'pay' },
  { date: '1st', label: 'Rent due', amount: '−$750', type: 'rent' },
  { date: 'Dec 14–18', label: 'Finals week', amount: '', type: 'finals' },
  { date: 'Jan 14', label: 'Spring aid disbursement', amount: '+$3,100', type: 'aid' },
]

// ---------- Roommate split ----------
export const roommates = [
  { id: 'alex', name: 'Alex', initials: 'A', color: '#003262', you: true },
  { id: 'jordan', name: 'Jordan', initials: 'J', color: '#3B7EA1' },
  { id: 'priya', name: 'Priya', initials: 'P', color: '#EE1F60' },
]

export const sharedExpenses = [
  { id: 'rent', name: 'October rent', emoji: '🏠', amount: 2250, paidBy: 'jordan', date: 'Oct 1' },
  { id: 'util', name: 'Electricity & gas', emoji: '⚡', amount: 96, paidBy: 'alex', date: 'Oct 9' },
  { id: 'wifi', name: 'Wi‑Fi', emoji: '📶', amount: 60, paidBy: 'priya', date: 'Oct 5' },
  { id: 'groc', name: 'Shared groceries', emoji: '🛒', amount: 84, paidBy: 'alex', date: 'Oct 14' },
]

export function computeBalances(expenses, people) {
  const net = Object.fromEntries(people.map((p) => [p.id, 0]))
  for (const e of expenses) {
    const share = e.amount / people.length
    for (const p of people) net[p.id] -= share
    net[e.paidBy] += e.amount
  }
  // Greedy settle-up: debtors pay creditors.
  const debtors = people.filter((p) => net[p.id] < -0.005).map((p) => ({ id: p.id, amt: -net[p.id] }))
  const creditors = people.filter((p) => net[p.id] > 0.005).map((p) => ({ id: p.id, amt: net[p.id] }))
  debtors.sort((a, b) => b.amt - a.amt)
  creditors.sort((a, b) => b.amt - a.amt)
  const transfers = []
  let i = 0
  let j = 0
  while (i < debtors.length && j < creditors.length) {
    const amt = Math.min(debtors[i].amt, creditors[j].amt)
    transfers.push({ from: debtors[i].id, to: creditors[j].id, amount: Math.round(amt * 100) / 100 })
    debtors[i].amt -= amt
    creditors[j].amt -= amt
    if (debtors[i].amt < 0.005) i++
    if (creditors[j].amt < 0.005) j++
  }
  return { net, transfers }
}

export const fmt = (n, opts = {}) =>
  (n < 0 ? '−' : '') +
  '$' +
  Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: opts.cents ? 2 : 0,
    maximumFractionDigits: opts.cents ? 2 : 0,
  })

export const fmtDate = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
