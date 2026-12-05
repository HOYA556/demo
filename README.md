# Golden Bear Budget — demo

A mobile-first clickable demo of **Golden Bear Budget**, a budgeting app for college students that benchmarks your spending against other students at your own school (starting with UC Berkeley).

**Live demo:** https://hoya556.github.io/demo/

All data is fake sample data. No logins, no backend, no payments.

## Screens

1. **Welcome** – pick your school, meet sample student Alex (Berkeley freshman, $1,500/month)
2. **Dashboard** – money left this month + spending by category
3. **Campus Benchmark** – each category vs. the typical Berkeley student (green / yellow / red)
4. **Smart Alert** – "You've used 80% of your food budget and it's only the 18th"
5. **Semester Planner** – balance projection with aid & paycheck dates; toggle fixes to avoid running out
6. **Roommate Split** – shared rent, utilities and groceries, who owes whom
7. **Plans** – Free vs. Premium ($3.99/mo) + "Free through your university"

Tap the **Demo** button (bottom right) to jump between steps or **Reset demo**. On a laptop, ←/→ arrow keys step through the demo too.

## Develop

```bash
npm install
npm run dev
```

Built with Vite + React (HashRouter, base `/demo/`). Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
