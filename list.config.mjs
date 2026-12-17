// What this list asks the Frontrunner Jobs API for, and how it shows it. update.mjs reads this.
// The API's vocabulary: https://jobsfrontrunner.com/api/v1
/** Remote roles whose page says people in India may apply (open_to=IN), mid level and up,
 *  posted in the last 30 days, newest first. Both tables read the same answers. */
const SEARCH = { remote: '1', open_to: 'IN', level: 'mid,senior,lead,manager,director', since: '30', sort: 'new' };
/** Listed in India: its place says India, or its title does ("Recruiter (Anywhere in India)"). */
const inIndia = (j) => /\bIndia\b/.test(`${j.place ?? ''} ${j.title ?? ''}`);

export default {
  name: 'remote-jobs-india',
  // utm_campaign on every link, so sign-ups from this list are counted as this list.
  campaign: 'remote-jobs-india',
  sections: [
    { heading: 'Roles listed outside India', searches: [SEARCH], keep: (j) => !inIndia(j), maxRows: 200 },
    { heading: 'Roles listed in India', searches: [SEARCH], keep: inIndia, maxRows: 150 },
  ],
  // Most of these roles are listed in India, so the list reads deep to find the ones abroad.
  maxPages: 30,
  columns: ['company', 'title', 'level', 'place', 'salary', 'posted', 'link'],
  empty: 'No open roles right now. The list updates every 6 hours.',
};
