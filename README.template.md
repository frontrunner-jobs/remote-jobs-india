# Remote jobs open to people in India (updated every 6 hours)

Remote roles for experienced people, mid level and up, where the employer says people in India may apply: India is on the employer's list of countries, or the employer opens the role to anyone, anywhere. Posted in the last 30 days, from company career sites and job boards. **{{COUNT}} roles** right now: first the roles listed outside India, then those listed in India.

Last updated: {{UPDATED}}

Jobs from [Frontrunner Jobs](https://jobsfrontrunner.com/jobs?utm_source=github&utm_medium=readme&utm_campaign=remote-jobs-india). Each link opens the job on Frontrunner Jobs, where you can read the full description, see who may apply, and apply. Pay is shown as the employer states it, in its own currency, where it states one.

{{TABLE}}

---

How this list is made: a GitHub Action runs [`update.mjs`](update.mjs) every 6 hours. It asks the free [Frontrunner Jobs API](https://jobsfrontrunner.com/api/v1) for remote roles open to people in India (`open_to=IN`), at mid level and above, posted within 30 days, newest first, and rewrites this page. What it asks for is in [`list.config.mjs`](list.config.mjs). Spotted a closed role? It drops off at the next update.
