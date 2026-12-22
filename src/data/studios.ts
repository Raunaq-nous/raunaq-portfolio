// Tools with their own redesigned interface: hosted here in full, each with a film. Everything else about a tool stays in its tour and stack files.
export interface Studio { name: string; line: string; ask: string; screens: [hash: string, title: string, caption: string][] }
export const studios: Record<string, Studio> = {
  'generative-scheduler': {
    name: 'Sequence', line: 'Say what you need to deliver. It works out the steps, tries every mix of teams, and shows which plan finishes when, at what cost.', ask: 'Plan any work that repeats',
    screens: [['#/plan/stores/options', 'Every plan that works', 'Each dot is a complete plan. The blue ones can’t be beaten on both time and cost.'], ['#/plan/stores/schedule', 'The plan, day by day', 'What happens when, and what sets the finish date.'], ['#/plan/stores/steps', 'Steps and teams', 'Change a team and the finish date moves with it.'], ['#/plan/wards/playback', 'Watch it happen', 'The plan played forward, one day at a time.'], ['#/system', 'How it works', 'What goes in, what each part does, and what comes out.']],
  },
  abacus: {
    name: 'Abacus', line: 'Somebody offers you $30M for your company. Abacus tells you what you would have to believe for that to be right.', ask: 'Test an offer',
    screens: [['', 'Every belief is a bead', 'Drag one and the worth changes. The offer stands on the same line as the answer.'], ['#/fernway/profit', 'The books, open', 'Seven pages of working. Touch any number to see the sum behind it.'], ['#/oddfellow/worth', 'Added up in today’s money', 'Each year’s cash, marked down for the wait and the risk.'], ['#/fernway/doubt', 'How far off could it be?', 'Every belief moved a little either way, to show which one matters.']],
  },
  cartograph: {
    name: 'Cartograph', line: 'Everyone says put AI in it. Cartograph draws how the work really runs, then tells you whether AI would help.', ask: 'Follow a piece of work',
    screens: [['', 'The work, drawn as ground', 'The road is as long as the job takes. Hills are people working. The flat ground is waiting.'], ['#/claims/change', 'A different road', 'AI prepares each claim, so it never joins the queue. A person still decides.'], ['#/claims/worth', 'What it costs to get there', 'Sometimes the honest answer is: not in the first year.'], ['#/claims/proof', 'The evidence', 'Numbered pins open the exact words each claim rests on.']],
  },
};
